#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = [
#   "einops>=0.6.0",
#   "huggingface_hub>=0.27.0",
#   "numpy>=1.21.0",
#   "onnxruntime-gpu>=1.23.2; sys_platform != 'darwin'",
#   "onnxruntime>=1.23.2; sys_platform == 'darwin'",
#   "Pillow>=9.0.0",
#   "rembg>=2.0.88",
#   "timm>=0.6.0",
#   "torch>=2.0.0",
#   "torchvision>=0.15.0",
# ]
# ///
"""Remove image backgrounds with RMBG-2.0 or BEN.

The default model is RMBG-2.0 (CC BY-NC 4.0, commercial use requires a BRIA
agreement). Use --model ben for the MIT-licensed BEN model. The first run
downloads the selected model into its cache.

For this repository:

    uv run tools/remove_background.py \\
      public/products/incoming -o public/products --format webp --height 400 --trim

RMBG-2.0 runs on CPU by default. Use --device cuda for BEN, or for RMBG-2.0
when onnxruntime-gpu can load the CUDA libraries.
"""

from __future__ import annotations

import argparse
import hashlib
import importlib.util
import sys
from pathlib import Path
from typing import Iterable

REPO_ID = "PramaLLC/BEN"
REVISION = "dff72af5b97f7ef93c74fa61882adb8af3d62325"
MODEL_FILENAME = "model.py"
WEIGHTS_FILENAME = "BEN_Base.pth"
MODEL_SHA256 = "a3ba6e74a8a72b0d7fd9b6c52e53c33ca10da37c7438aaafa63f2d87a3d42b5d"
WEIGHTS_SHA256 = "9f00a5804c96afed6e19be09dbbbe56ccaf82cff3d751f44aadb9626b77facfa"
IMAGE_EXTENSIONS = {
    ".bmp",
    ".jpeg",
    ".jpg",
    ".png",
    ".tif",
    ".tiff",
    ".webp",
}


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def verify_sha256(path: Path, expected: str) -> None:
    actual = sha256_file(path)
    if actual != expected:
        raise RuntimeError(
            f"sha256 mismatch for {path}: expected {expected}, got {actual}"
        )


def download_model_file(filename: str, expected_sha256: str, verify: bool) -> Path:
    from huggingface_hub import hf_hub_download

    path = Path(
        hf_hub_download(
            repo_id=REPO_ID,
            filename=filename,
            revision=REVISION,
        )
    )
    if verify:
        verify_sha256(path, expected_sha256)
    return path


def resolve_model_files(model_dir: Path | None, verify: bool) -> tuple[Path, Path]:
    if model_dir is None:
        model_path = download_model_file(MODEL_FILENAME, MODEL_SHA256, verify)
        weights_path = download_model_file(WEIGHTS_FILENAME, WEIGHTS_SHA256, verify)
        return model_path, weights_path

    model_path = model_dir / MODEL_FILENAME
    weights_path = model_dir / WEIGHTS_FILENAME
    if not model_path.is_file():
        raise FileNotFoundError(model_path)
    if not weights_path.is_file():
        raise FileNotFoundError(weights_path)
    if verify:
        verify_sha256(model_path, MODEL_SHA256)
        verify_sha256(weights_path, WEIGHTS_SHA256)
    return model_path, weights_path


def load_model_module(path: Path):
    module_name = "_ben_model"
    if module_name in sys.modules:
        return sys.modules[module_name]

    spec = importlib.util.spec_from_file_location(module_name, path)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"cannot load model module from {path}")

    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    spec.loader.exec_module(module)
    return module


def resolve_device(name: str):
    import torch

    if name == "cpu":
        return torch.device("cpu")
    if name == "cuda":
        if not torch.cuda.is_available():
            raise RuntimeError("CUDA is not available")
        return torch.device("cuda")
    if name == "mps":
        if not (
            hasattr(torch.backends, "mps") and torch.backends.mps.is_available()
        ):
            raise RuntimeError("MPS is not available")
        return torch.device("mps")

    if torch.cuda.is_available():
        return torch.device("cuda")
    if hasattr(torch.backends, "mps") and torch.backends.mps.is_available():
        return torch.device("mps")
    return torch.device("cpu")


def load_model(model_dir: Path | None, device_name: str, verify: bool):
    import torch

    model_path, weights_path = resolve_model_files(model_dir, verify)
    module = load_model_module(model_path)
    device = resolve_device(device_name)

    model = module.BEN_Base()
    model.loadcheckpoints(str(weights_path))
    model.to(device).eval()
    return model, torch, device


def resolve_onnx_providers(name: str) -> list[str]:
    import onnxruntime as ort

    available = set(ort.get_available_providers())
    if name == "cpu":
        return ["CPUExecutionProvider"]
    if name == "mps":
        raise RuntimeError("RMBG-2.0 does not support MPS")
    if name == "cuda":
        if "CUDAExecutionProvider" not in available:
            raise RuntimeError(
                "RMBG-2.0 CUDA requires onnxruntime-gpu with CUDA libraries"
            )
        return ["CUDAExecutionProvider", "CPUExecutionProvider"]
    return ["CPUExecutionProvider"]


def load_rmbg_session(device_name: str):
    from rembg import new_session

    session = new_session(
        "bria-rmbg",
        providers=resolve_onnx_providers(device_name),
    )
    actual = session.inner_session.get_providers()
    return session, actual[0] if actual else "CPUExecutionProvider"


def remove_rmbg_background(session, image):
    from rembg import remove

    foreground = remove(image, session=session)
    if not hasattr(foreground, "getchannel"):
        raise RuntimeError("RMBG-2.0 did not return a PIL image")
    foreground = foreground.convert("RGBA")
    return foreground.getchannel("A"), foreground


def collect_inputs(inputs: Iterable[Path], recursive: bool) -> list[tuple[Path, Path]]:
    collected: list[tuple[Path, Path]] = []

    for input_path in inputs:
        if input_path.is_file():
            if input_path.suffix.lower() not in IMAGE_EXTENSIONS:
                raise ValueError(f"unsupported image extension: {input_path}")
            collected.append((input_path, input_path.parent))
            continue

        if not input_path.is_dir():
            raise FileNotFoundError(input_path)

        pattern = "**/*" if recursive else "*"
        files = sorted(
            path
            for path in input_path.glob(pattern)
            if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS
        )
        if not files:
            raise ValueError(f"no images found in {input_path}")
        collected.extend((path, input_path) for path in files)

    return collected


def output_path_for(
    source: Path,
    input_root: Path,
    output_dir: Path,
    image_format: str,
) -> Path:
    relative = source.relative_to(input_root)
    return output_dir / relative.with_suffix(f".{image_format}")


def mask_path_for(source: Path, input_root: Path, mask_dir: Path) -> Path:
    relative = source.relative_to(input_root)
    return mask_dir / relative.with_suffix(".png")


def crop_to_alpha(image, padding: int, threshold: int):
    alpha = image.getchannel("A")
    if threshold:
        alpha = alpha.point(lambda value: 255 if value > threshold else 0)
    bbox = alpha.getbbox()
    if bbox is None:
        raise RuntimeError("model returned an empty foreground")

    if padding:
        left, upper, right, lower = bbox
        bbox = (
            max(0, left - padding),
            max(0, upper - padding),
            min(image.width, right + padding),
            min(image.height, lower + padding),
        )
    return image.crop(bbox)


def resize_to_height(image, height: int | None):
    if height is None:
        return image

    from PIL import Image

    width = max(1, round(image.width * height / image.height))
    return image.resize((width, height), Image.Resampling.LANCZOS)


def save_foreground(
    image,
    destination: Path,
    image_format: str,
    height: int | None,
    trim: bool,
    padding: int,
    trim_threshold: int,
    webp_quality: int,
) -> None:
    from PIL import Image

    result = image.convert("RGBA")
    if trim:
        result = crop_to_alpha(result, padding, trim_threshold)
    result = resize_to_height(result, height)
    destination.parent.mkdir(parents=True, exist_ok=True)

    if image_format == "webp":
        result.save(
            destination,
            format="WEBP",
            quality=webp_quality,
            method=6,
        )
    else:
        result.save(destination, format="PNG", optimize=True)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Remove image backgrounds with RMBG-2.0 or BEN.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=(
            "RMBG-2.0 is the default; use --model ben for BEN. The first run "
            "downloads the selected model.\n"
            "RMBG-2.0 is CC BY-NC 4.0; commercial use requires a BRIA agreement."
        ),
    )
    parser.add_argument("inputs", nargs="+", type=Path)
    parser.add_argument(
        "-o",
        "--output-dir",
        type=Path,
        default=Path("bg-removed"),
    )
    parser.add_argument(
        "-f",
        "--format",
        choices=("png", "webp"),
        default="png",
        dest="image_format",
    )
    parser.add_argument("--height", type=int)
    parser.add_argument("--padding", type=int, default=0)
    parser.add_argument("--trim", action="store_true")
    parser.add_argument("--trim-threshold", type=int, default=32)
    parser.add_argument("--recursive", action="store_true")
    parser.add_argument("--overwrite", action="store_true")
    parser.add_argument("--mask-dir", type=Path)
    parser.add_argument(
        "--model",
        choices=("rmbg-2.0", "ben"),
        default="rmbg-2.0",
    )
    parser.add_argument(
        "--device",
        choices=("auto", "cpu", "cuda", "mps"),
        default="auto",
    )
    parser.add_argument("--model-dir", type=Path)
    parser.add_argument("--no-verify", action="store_true")
    parser.add_argument("--webp-quality", type=int, default=90)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    if args.height is not None and args.height < 1:
        raise SystemExit("--height must be positive")
    if args.padding < 0:
        raise SystemExit("--padding cannot be negative")
    if not 0 <= args.trim_threshold <= 255:
        raise SystemExit("--trim-threshold must be between 0 and 255")
    if not 0 <= args.webp_quality <= 100:
        raise SystemExit("--webp-quality must be between 0 and 100")

    from PIL import Image, ImageOps

    files = collect_inputs(args.inputs, args.recursive)
    if args.model == "ben":
        model, _, device = load_model(
            args.model_dir,
            args.device,
            not args.no_verify,
        )
        session = None
        loaded_name = "BEN"
    else:
        if args.model_dir is not None:
            raise SystemExit("--model-dir is only supported for --model ben")
        session, device = load_rmbg_session(args.device)
        model = None
        loaded_name = "RMBG-2.0"

    print(
        f"{loaded_name} loaded on {device}; processing {len(files)} image(s)",
        file=sys.stderr,
    )

    failures = 0
    for index, (source, input_root) in enumerate(files, start=1):
        destination = output_path_for(
            source,
            input_root,
            args.output_dir,
            args.image_format,
        )
        if destination.exists() and not args.overwrite:
            print(f"skip existing: {destination}", file=sys.stderr)
            continue

        try:
            with Image.open(source) as opened:
                image = ImageOps.exif_transpose(opened)
                image.load()
            if args.model == "ben":
                mask, foreground = model.inference(image)
            else:
                mask, foreground = remove_rmbg_background(session, image)

            if args.mask_dir is not None:
                mask_destination = mask_path_for(
                    source,
                    input_root,
                    args.mask_dir,
                )
                mask_destination.parent.mkdir(parents=True, exist_ok=True)
                mask.save(mask_destination)

            save_foreground(
                foreground,
                destination,
                args.image_format,
                args.height,
                args.trim,
                args.padding,
                args.trim_threshold,
                args.webp_quality,
            )
            print(
                f"[{index}/{len(files)}] {source} -> {destination}",
                file=sys.stderr,
            )
        except Exception as error:
            failures += 1
            print(f"error: {source}: {error}", file=sys.stderr)

    if failures:
        print(f"failed: {failures} image(s)", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
