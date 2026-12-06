import type { CSSProperties } from 'react'
import type { ProductImageKey } from '~/data/productImages'

export type Product = {
  name: string
  faces: number
  faceSpan?: number
  height?: number
  images?: ProductImageKey[]
}

export type Shelf = {
  products: Product[]
}

export type Group = {
  id: string
  title: string
  color: string
  background: string
  shelves: Shelf[]
}

export type NumberedProduct = {
  product: Product
  number: number
}

export type NumberedShelf = {
  products: NumberedProduct[]
}

export type NumberedGroup = {
  group: Group
  shelves: NumberedShelf[]
}

export const CM_PER_FACE = 8

export function faceSpanToCm(span: number) {
  return span * CM_PER_FACE
}

export function cmToFaceSpan(cm: number) {
  return cm / CM_PER_FACE
}

export function formatCm(cm: number) {
  return Number(cm.toFixed(1)).toString()
}

export function productHeight(product: Product) {
  return Math.max(1, Math.round(product.height ?? 1))
}

export function numberProducts(groups: Group[]): NumberedGroup[] {
  let nextNumber = 1

  return groups.map((group) => ({
    group,
    shelves: group.shelves
      .filter((shelf) => shelf.products.length > 0)
      .map((shelf) => ({
        products: shelf.products.map((product) => ({
          product,
          number: nextNumber++,
        })),
      })),
  }))
}

export const groups: Group[] = [
  {
    id: 'milk',
    title: 'Молоко',
    color: '#1565c0',
    background: '#e8f2ff',
    shelves: [
      {
        products: [
          {
            name: 'Сливки Эрманн/Альпенгурт 100г',
            faces: 1,
            images: ['ehrmann', 'alpengurt'],
          },
          {
            name: 'Сливки Молочный мир 0.5л',
            faces: 1,
            images: ['molochnyyMir'],
          },
          {
            name: 'Сливки Свежие новости 430г бут.',
            faces: 1,
            images: ['svezhiyeNovosti'],
          },
          {
            name: 'Сливки Брест-Литовск 250г бут.',
            faces: 2,
            images: ['brestLitovsk'],
          },
          {
            name: 'Сливки Ляховичок 10%/20% 250г',
            faces: 2,
            images: ['lyakhovichok'],
          },
          {
            name: 'Сливки Рогачевъ 10%-20% 500мл',
            faces: 1,
            images: ['rogachev'],
          },
          {
            name: 'Сливки Минская марка 500г',
            faces: 1,
            images: ['minskayaMarka'],
          },
          {
            name: 'Сливки Минская марка 10-20% 200мл',
            faces: 2,
            images: ['minskayaMarka200'],
          },
          {
            name: 'Крем сливочный Минская марка 33%',
            faces: 1,
            images: ['minskayaMarkaKrem33'],
          },
          {
            name: 'Сливки Простоквашино 10-20% 200г',
            faces: 2,
            images: ['prostokvashino'],
          },
          {
            name: 'Сливки Рогачевъ 10-20% 200г',
            faces: 1,
            height: 2,
            images: ['rogachev200'],
          },
          {
            name: 'Сливки Беллакт 10-20% 200г',
            faces: 1,
            height: 2,
            images: ['bellakt'],
          },
          {
            name: 'Крем для взбивания Беллакт 33% 200г',
            faces: 1,
            height: 2,
            images: ['bellaktWhippingCream33'],
          },
          {
            name: 'Молоко сгущ. 8.5% Рогачевъ/Глубокое',
            faces: 1,
            images: ['sgushchennoeRogachev', 'sgushchennoeGlubokoe'],
          },
          {
            name: 'Сгущ. молоко 8.5% Глубокое',
            faces: 1,
            height: 2,
            images: ['sgushchennoeGlubokoe85'],
          },
          {
            name: 'Сгущ. молоко 8.5% Рогачевъ',
            faces: 1,
            height: 2,
            images: ['sgushchennoeRogachev85'],
          },
          {
            name: 'Сгущ. молоко вар. Лакомка/Егорка',
            faces: 1,
            height: 2,
            images: ['sgushchennoeLakomka', 'sgushchennoeEgorka'],
          },
          {
            name: 'Молоко сгущ. с какао Рогачев/Глубокое',
            faces: 1,
            height: 2,
            images: ['sgushchennoeKakaoRogachev', 'sgushchennoeKakaoGlubokoe'],
          },
          {
            name: 'Молоко сгущ. 5% Глубокое',
            faces: 1,
            height: 2,
            images: ['sgushchennoeGlubokoe5'],
          },
          {
            name: 'Молоко сгущ. с ставней Глубокое',
            faces: 1,
            height: 2,
            images: ['sgushchennoeGlubokoeStavney'],
          },
          {
            name: 'Молоко сгущ с фруктозой Глубокое',
            faces: 1,
            height: 2,
            images: ['sgushchennoeGlubokoeFructose'],
          },
          {
            name: 'Молоко конц. 8.6% Глубокое',
            faces: 1,
            height: 2,
            images: ['milkConcentratedGlubokoe86'],
          },
          {
            name: 'Сливки сгущ. Глубокое/Рогачевъ',
            faces: 1,
            height: 2,
            images: ['creamCondensedGlubokoe', 'creamCondensedRogachev'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Молоко минская марка 500мл',
            faces: 2,
            faceSpan: 1.5,
            images: ['minskayaMarkaMilk500'],
          },
          {
            name: 'Молоко топленое Славянские традиции 500мл',
            faces: 2,
            faceSpan: 1.5,
            images: ['milkBakedSlavyanskieTraditsii500'],
          },
          {
            name: 'Молоко топленое Молочный мир 500мл',
            faces: 1,
            faceSpan: 2,
            images: ['milkBakedMolochnyyMir500'],
          },
          {
            name: 'Молоко Депи 250мл',
            faces: 6,
            faceSpan: 4.25,
            images: ['milkDepi250'],
          },
          {
            name: 'Молоко Бабушкина крынка 200мл',
            faces: 3,
            faceSpan: 2.5,
            height: 2,
            images: ['milkBabushkinaKrynka200'],
          },
          {
            name: 'Молоко Рогачевъ 200мл',
            faces: 3,
            faceSpan: 2.5,
            height: 2,
            images: ['milkRogachev200ml'],
          },
          {
            name: 'Молоко Беллакт 200мл',
            faces: 3,
            faceSpan: 2.25,
            height: 2,
            images: ['milkBellakt200ml'],
          },
          {
            name: 'Молоко козье Беллакт 200мл',
            faces: 2,
            faceSpan: 1.5,
            height: 2,
            images: ['milkGoatBellakt200ml'],
          },
          {
            name: 'Молочный мир асс. 280г бут',
            faces: 3,
            faceSpan: 2.25,
            images: ['molochnyyMirAssorti280'],
          },
          {
            name: 'Чудо коктейль мол 200мл',
            faces: 5,
            faceSpan: 3.125,
            images: ['chudoKokteylMol200'],
          },
          {
            name: 'Чудо коктейль мол 960г',
            faces: 3,
            faceSpan: 3.75,
            images: ['chudoKokteylMol960'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Молоко Савушкин 1л т-брик',
            faces: 3,
            images: ['milkSavushkin1lTBrik'],
          },
          {
            name: 'Молоко Ясь Белоус/Можно 1л ТБА',
            faces: 2,
            images: ['milkYasBelous1lTba', 'milkMozhno1lTba'],
          },
          {
            name: 'Молоко минская марка/Славянские традиции 0.9 бут',
            faces: 4,
            images: ['minskayaMarkaMilk09', 'slavyanskieTraditsiiMilk09'],
          },
          {
            name: 'Молоко Савушкин 1л бут',
            faces: 7,
            images: ['milkSavushkin1lBottle'],
          },
          {
            name: 'Молоко Здравушка 0.93л бут',
            faces: 3,
            images: ['milkZdravushka093'],
          },
          {
            name: 'Молоко Беллакт 900мл бут',
            faces: 3,
            images: ['milkBellakt900mlBottle'],
          },
          {
            name: 'Молоко Остромечевские просторы 1л бут',
            faces: 2,
            images: ['milkOstromechevskieProstory1l'],
          },
          {
            name: 'Молоко Поставы городок 1л бут',
            faces: 2,
            faceSpan: 3,
            images: ['milkPostavyGorodok1l'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Молоко Ляховичок 1л п-пак',
            faces: 3,
            images: ['milkLyakhovichok1l'],
          },
          {
            name: 'Молоко Сновское 1л п-пак',
            faces: 1,
            images: ['milkSnovskoe1l'],
          },
          {
            name: 'Молоко Минская марка 1л п-пак',
            faces: 1,
            images: ['milkMinskayaMarka1l'],
          },
          {
            name: 'Молоко минская марка/Славянские традиции 0.9 бут',
            faces: 4,
            images: ['minskayaMarkaMilk09', 'slavyanskieTraditsiiMilk09'],
          },
          {
            name: 'Молоко Савушкин 1л бут',
            faces: 7,
            images: ['milkSavushkin1lBottle'],
          },
          {
            name: 'Молоко Здравушка 0.93л бут',
            faces: 3,
            images: ['milkZdravushka093'],
          },
          {
            name: 'Молоко Беллакт 900мл бут',
            faces: 3,
            images: ['milkBellakt900mlBottle'],
          },
          {
            name: 'Молоко Молочный мир 0.95л бут',
            faces: 2,
            images: ['milkMolochnyyMir095'],
          },
          {
            name: 'Молоко Бабушкина Крынка 0.9л бут',
            faces: 2,
            faceSpan: 3,
            images: ['milkBabushkinaKrynka09'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Молоко Бабушкина крынка 1л т-пак',
            faces: 2,
            faceSpan: 3,
            images: ['milkBabushkinaKrynka1lTpak'],
          },
          {
            name: 'Молоко Молочный мир 1л ТБА',
            faces: 1,
            images: ['milkMolochnyyMir1lTba'],
          },
          {
            name: 'Молоко Минская марка 1.5л п-пак',
            faces: 1,
            images: ['milkMinskayaMarka15l'],
          },
          {
            name: 'Молоко Минская марка/Славянские традиции 1.5л бут',
            faces: 3,
            faceSpan: 4,
            images: ['minskayaMarkaMilk15', 'slavyanskieTraditsiiMilk15'],
          },
          {
            name: 'Молоко Савушкин 1л бут',
            faces: 7,
            images: ['milkSavushkin1lBottle'],
          },
          {
            name: 'Молоко МОЖНО/Здравушка Топленое 0.93л бут',
            faces: 3,
            images: ['milkMozhno093', 'milkZdravushkaBaked093'],
          },
          {
            name: 'Молоко Беллакт 1.9л бут',
            faces: 2,
            faceSpan: 3,
            images: ['milkBellakt19'],
          },
          {
            name: 'Молоко Молочный мир 1.45л бут',
            faces: 2,
            faceSpan: 2,
            images: ['milkMolochnyyMir145'],
          },
          {
            name: 'Молоко Бабушкина Крынка 0.9л бут',
            faces: 2,
            faceSpan: 3,
            images: ['milkBabushkinaKrynka09'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Planto Barista/Nemoloko 1л ТБА',
            faces: 4,
            faceSpan: 3,
            images: ['plantoBarista1lTba', 'nemoloko1lTba'],
          },
          {
            name: 'Молоко Беллакт 400г',
            faces: 1,
            faceSpan: 1.75,
            images: ['milkBellakt400'],
          },
          {
            name: 'Сливки Удачный выбор 400г',
            faces: 2,
            images: ['udachnyyVyborCream400'],
          },
          {
            name: 'Молоко в пленке различной жирности',
            faces: 20,
            faceSpan: 20.25,
            images: ['milkFilmAssorted'],
          },
        ],
      },
    ],
  },
  {
    id: 'kefir',
    title: 'Кефиры',
    color: '#6a1b9a',
    background: '#f3e9fb',
    shelves: [
      {
        products: [
          {
            name: 'Кефир Лесные ягоды 2.5% 500г',
            faces: 2,
            images: ['kefirLesnyeYagody25'],
          },
          {
            name: 'Беллакт Гранд Айранд 220г пл.ст.',
            faces: 2,
            images: ['kefirBellaktGrandAiran220'],
          },
          {
            name: 'Молочные горки Тайран 220г пл.ст.',
            faces: 2,
            faceSpan: 2,
            images: ['kefirMolochnyeGorkiTairan220'],
          },
          {
            name: 'Ряженка Савушкин 415г бут',
            faces: 5,
            faceSpan: 4,
            images: ['kefirSavushkin415'],
          },
          {
            name: 'Простокваша Славянские Традиции/Ряженка Славянские традиции 380г ст',
            faces: 2,
            images: [
              'kefirProstokvashaSlavyanskie380',
              'kefirRyazhenkaSlavyanskie380',
            ],
          },
          {
            name: 'Ряженка Минская марка 500г. пюр-пак',
            faces: 1,
            images: ['kefirRyazhenkaMinskaya500'],
          },
          {
            name: 'Протеиновый коктейль Рогачевъ 210г ТБА',
            faces: 1,
            height: 2,
            images: ['kefirRogachevProtein210'],
          },
          {
            name: 'Напиток Exponenta пюр-пак',
            faces: 6,
            faceSpan: 5.25,
            images: ['kefirExponenta'],
          },
          {
            name: 'Напиток Экспонента НОРМ-ПРО 250г бут',
            faces: 3,
            faceSpan: 3,
            images: ['kefirExponentaNormPro250'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Кефир Минская марка 0.5л т-пак',
            faces: 2,
            images: ['kefirMinskayaMarka05Tpak'],
          },
          {
            name: 'БиоФит 480г бут',
            faces: 2,
            images: ['kefirBioFit480'],
          },
          {
            name: 'Молочный мир Бифитат/Молочный мир ДарАйран 500г бут',
            faces: 2,
            images: [
              'kefirMolochnyyMirBifitat500',
              'kefirMolochnyyMirDarAyran500',
            ],
          },
          {
            name: 'Кефир Савушкин 415г бут',
            faces: 5,
            faceSpan: 4,
            images: ['kefirSavushkin415'],
          },
          {
            name: 'Ряженка Савушкин 415г бут',
            faces: 4,
            faceSpan: 3,
            images: ['ryazhenkaSavushkin415'],
          },
          {
            name: 'Протеиновый коктейль Рогачевъ 210г ТБА',
            faces: 1,
            height: 2,
            images: ['kefirRogachevProtein210'],
          },
          {
            name: 'Напиток Exponenta пюр-пак',
            faces: 6,
            faceSpan: 5.25,
            images: ['kefirExponenta'],
          },
          {
            name: 'EXPONENTA Экспотоник 500мл бут',
            faces: 3,
            faceSpan: 3,
            images: ['kefirExponentaExpotonik500'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Кефир Славянские традиции/Минская марка 900мл бут',
            faces: 2,
            images: ['kefirSlavyanskieTraditsii900', 'kefirMinskayaMarka900'],
          },
          {
            name: 'БиоФит кефирный 930г бут',
            faces: 2,
            images: ['kefirBioFit930'],
          },
          {
            name: 'Кефир Свежие новости/Бабушкина крынка 900г бут',
            faces: 2,
            images: ['kefirSvezhiyeNovosti900', 'kefirBabushkinaKrynka900'],
          },
          {
            name: 'Кефир Савушкин 950г бут',
            faces: 6,
            images: ['kefirSavushkin950'],
          },
          {
            name: 'Ряженка Савушкин 950г бут',
            faces: 2,
            images: ['ryazhenkaSavushkin950'],
          },
          {
            name: 'TEOS PRO/ТОП POWER',
            faces: 6,
            faceSpan: 5.25,
            images: ['kefirTeosPro', 'kefirTopPower'],
          },
          {
            name: 'TEOS PRO 250г бут',
            faces: 4,
            faceSpan: 3,
            images: ['kefirTeosPro250'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Кефир Славянские традиции/Минская марка 900мл бут',
            faces: 2,
            images: ['kefirSlavyanskieTraditsii900', 'kefirMinskayaMarka900'],
          },
          {
            name: 'Биокефир Здравушка/Кефир МОЖНО 930г бут',
            faces: 2,
            images: ['kefirZdravushkaBio930', 'kefirMozhno930'],
          },
          {
            name: 'Кефир Беллакт 900г бут',
            faces: 2,
            images: ['kefirBellakt900'],
          },
          {
            name: 'Кефир Савушкин 950г бут',
            faces: 6,
            images: ['kefirSavushkin950'],
          },
          {
            name: 'Ряженка Савушкин 950г бут',
            faces: 2,
            images: ['ryazhenkaSavushkin950'],
          },
          {
            name: 'Коктейль молочный ТМ ТОП, ШЕЙК, ПАУЭР, КАФЕ, КУЛ, МИСТЕРИ 330-450г бут',
            faces: 6,
            faceSpan: 5.25,
            images: ['kefirMilkCocktailTop330450'],
          },
          {
            name: 'Бионапиток Активил 500г бут',
            faces: 4,
            faceSpan: 3,
            images: ['kefirBionapitokAktivl500'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Кефир/Продукт кефирный в пленке',
            faces: 10,
            images: ['kefirFilmAssorted'],
          },
          {
            name: 'Ряженка/закваска Агрокомбинат Снов 500г пленка',
            faces: 2,
            images: ['ryazhenkaZakvaskaAgrokombinatSnov500'],
          },
          {
            name: 'Сыворотка молочная Бабушкина крныка/Complimilk 1л пленка',
            faces: 2,
            images: ['wheyBabushkinaKrynkaComplimilk1l'],
          },
          {
            name: 'Савушкин с какао 750г',
            faces: 2,
            images: ['kefirSavushkinCocoa750'],
          },
          {
            name: 'ТОП ФРЕШ сыворочный с соком 500г бут',
            faces: 2,
            images: ['wheyTopFreshJuice500'],
          },
          {
            name: 'Сыворочный Савушкин Свежесть 850г бут',
            faces: 4,
            faceSpan: 4.25,
            images: ['wheySavushkinSvezhest850'],
          },
        ],
      },
    ],
  },
  {
    id: 'tvorog',
    title: 'Сметана и творог',
    color: '#2e7d32',
    background: '#e8f6e9',
    shelves: [
      {
        products: [
          {
            name: 'Сметана ТМ Брест-Литовск 380г пл.ст.',
            faces: 5,
            faceSpan: 6.25,
            images: ['smetanaBrestLitovsk380'],
          },
          {
            name: 'Сметана Свежие новости 380г пл.ст.',
            faces: 2,
            faceSpan: 2.5,
            images: ['smetanaSvezhiyeNovosti380'],
          },
          {
            name: 'Сметана Молочные горки 300г пл.ст.',
            faces: 1,
            faceSpan: 1.25,
            images: ['smetanaMolochnyeGorki300'],
          },
          {
            name: 'Творог Ляховичок Рассыпчатый 5% 700г пакет',
            faces: 1,
            faceSpan: 1.5,
            images: ['tvorogLyakhovichokRassypchatyy5700g'],
          },
          {
            name: 'Творог Ляховичок рассыпчатый 5% 350г пакет',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogLyakhovichokRassypchatyy5350g'],
          },
          {
            name: 'Творог Ляховичок рассыпчатый 2% 350г пакет',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogLyakhovichokRassypchatyy2350g'],
          },
          {
            name: 'Творог Клецкая крыначка Классический обезжир 400г пакет',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogKletskayaKrynachkaKlassicheskiyObezhir400'],
          },
          {
            name: 'Творог Клецкая крыначка Классический 9% 400г пакет',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogKletskayaKrynachkaKlassicheskiy9400'],
          },
          {
            name: 'Творог Ясь Белоус Классический 5% 400г пакет',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogYasBelousKlassicheskiy5400'],
          },
          {
            name: 'Творог Ясь Белоус Классический 5% 700г пакет',
            faces: 1,
            faceSpan: 1.5,
            images: ['tvorogYasBelousKlassicheskiy5700'],
          },
          {
            name: 'Творог Савушкин рассыпчат 5% 500г пакет',
            faces: 2,
            faceSpan: 3.25,
            images: ['tvorogSavushkinRassypchatyy5500'],
          },
          {
            name: 'Творог Савушкин рассыпчат 5% 700г пакет',
            faces: 2,
            faceSpan: 3.25,
            images: ['tvorogSavushkinRassypchat5700'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сметана ТМ Брест-Литовск 380г пл.ст.',
            faces: 5,
            faceSpan: 6.25,
            images: ['smetanaBrestLitovsk380'],
          },
          {
            name: 'Сметана Ляховичок 350г пл ст',
            faces: 2,
            faceSpan: 2.5,
            images: ['smetanaLyakhovichok350'],
          },
          {
            name: 'Сметана Ясь Белоус 350г пл.ст.',
            faces: 1,
            faceSpan: 1.25,
            images: ['smetanaYasBelous350'],
          },
          {
            name: 'Творог Молочные горки безлактоз 5% 350г пакет',
            faces: 1,
            faceSpan: 1.5,
            images: ['tvorogMolochnyeGorkiBezlaktoz5350'],
          },
          {
            name: 'Творог 1М безлактоз 5% 350г пакет',
            faces: 1,
            faceSpan: 1.5,
            images: ['tvorog1MBezlaktoz5350'],
          },
          {
            name: 'Творог Славянские традиции рассыпчат 2%/5% 350г пакет',
            faces: 2,
            faceSpan: 3.125,
            images: [
              'tvorogSlavyanskieTraditsiiRassypchat2',
              'tvorogSlavyanskieTraditsiiRassypchat5',
            ],
          },
          {
            name: 'Творог Минская марка рассыпчат 9% 350г пакет',
            faces: 1,
            faceSpan: 1.5,
            images: ['tvorogMinskayaMarkaRassypchat9350'],
          },
          {
            name: 'Творог Минская марка рассыпчат 5% 350г пакет',
            faces: 1,
            faceSpan: 1.5,
            images: ['tvorogMinskayaMarkaRassypchat5350'],
          },
          {
            name: 'Творог Савушкин рассыпчат 5% 350г пакет',
            faces: 2,
            faceSpan: 3.25,
            images: ['tvorogSavushkinRassypchat5350'],
          },
          {
            name: 'Творог Савушкин рассыпчат 9% 350г пакет',
            faces: 2,
            faceSpan: 3.25,
            images: ['tvorogSavushkinRassypchat9350'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сметана ТМ Брест-Литовск 380г пл.ст.',
            faces: 5,
            faceSpan: 6.25,
            images: ['smetanaBrestLitovsk380'],
          },
          {
            name: 'Сметана Славянские традиции/1М Молочный/Минская марка 380г пл.ст.',
            faces: 3,
            faceSpan: 3.75,
            images: ['smetanaSlavyanskieTraditsii1MMolchnyMinskaya380'],
          },
          {
            name: 'Творог Беллакт 5% 280г шайба',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogBellakt5280'],
          },
          {
            name: 'Творог Удачный выбор 3%/6% фас вес 1кг шайба',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogUdachnyyVybor361kg'],
          },
          {
            name: 'Творог Славянские традиции 5%/9% 335г. шайба',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogSlavyanskieTraditsii59335'],
          },
          {
            name: 'Творог Славянские традиции 5%/9% 355г шайба',
            faces: 2,
            faceSpan: 2.5,
            images: ['tvorogSlavyanskieTraditsii59355'],
          },
          {
            name: 'Творог Славянские традиции 9% 375г шайба',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogSlavyanskieTraditsii9375'],
          },
          {
            name: 'Творог Остромечевские просторы Домашний 9% вес 1кг шайба',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogOstromechevskieProstoryDomashniy91kg'],
          },
          {
            name: 'Творог Брест-Литовск 5% 300г шайба',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogBrestLitovsk5300'],
          },
          {
            name: 'Творог Брест-литовск 9% 300г шайба',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogBrestLitovsk9300'],
          },
          {
            name: 'Творог Савушкин 1% 300г шайба',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogSavushkin1300'],
          },
          {
            name: 'Творог Савушкин 5% 300г шайба',
            faces: 2,
            faceSpan: 2.5,
            images: ['tvorogSavushkin5300'],
          },
          {
            name: 'Творог Савушкин 9% 300г шайба',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogSavushkin9300'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сметана ТМ Брест-литовск в пл.ст. 180г',
            faces: 5,
            faceSpan: 6.25,
            height: 2,
            images: ['smetanaBrestLitovsk180'],
          },
          {
            name: 'Сметана Минская марка 180г пл.ст.',
            faces: 3,
            faceSpan: 3.75,
            height: 2,
            images: ['smetanaMinskayaMarka180'],
          },
          {
            name: 'Творог Молочные горки 5% 180г пачка',
            faces: 1,
            images: ['tvorogMolochnyeGorki5180'],
          },
          {
            name: 'Творог Беллакт 5%/9% 180г пачка',
            faces: 1,
            images: ['tvorogBellakt5180', 'tvorogBellakt9180'],
          },
          {
            name: 'Творог Ляховичок 2%/5%/9%/15% 200г пачка',
            faces: 2,
            images: [
              'tvorogLyakhovichok2200',
              'tvorogLyakhovichok5200',
              'tvorogLyakhovichok9200',
              'tvorogLyakhovichok15200',
            ],
          },
          {
            name: 'Творог Савушкин 2% 180г пачка',
            faces: 1,
            images: ['tvorogSavushkin2180'],
          },
          {
            name: 'Творог Савушкин 5% 180г пачка',
            faces: 3,
            images: ['tvorogSavushkin5180'],
          },
          {
            name: 'Творог Савушкин 9% 180г пачка',
            faces: 2,
            images: ['tvorogSavushkin9180'],
          },
          {
            name: 'Творог Савушкин 5% 180г клинок',
            faces: 2,
            images: ['tvorogSavushkin5180Klinok'],
          },
          {
            name: 'Творог Савушкин 9% 180г клинок',
            faces: 2,
            images: ['tvorogSavushkin9180Klinok'],
          },
          {
            name: 'Творог ТМ Свежие новости 7% 220г клинок',
            faces: 2,
            images: ['tvorogSvezhiyeNovosti7220'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сметана ТМ Брест-литовск в пл.ст. 180г',
            faces: 5,
            faceSpan: 6.25,
            height: 2,
            images: ['smetanaBrestLitovsk180'],
          },
          {
            name: 'Сметана Свежие новости 180г пл.ст.',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['smetanaSvezhiyeNovosti180'],
          },
          {
            name: 'Сметана Здравушка 180г пл.ст.',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['smetanaZdravushka180'],
          },
          {
            name: 'Сметана Молочный мир 200г пл.ст.',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['smetanaMolochnyyMir200'],
          },
          {
            name: 'Творог Снов 12% 250г линкавер',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogSnov12250'],
          },
          {
            name: 'Творог Ясь Белоус 4%/Творог Здравушка 5%/9% 200г флоу-пак',
            faces: 2,
            images: ['tvorogYasBelous4Flow200', 'tvorogZdravushka59Flow200'],
          },
          {
            name: 'Творог Complimilk 6% 200г пачка',
            faces: 1,
            images: ['tvorogComplimilk6200'],
          },
          {
            name: 'Творог Минская марка Традиционный 2%/5%/9% 180г пачка',
            faces: 3,
            images: [
              'tvorogMinskayaMarkaTraditsionny2180',
              'tvorogMinskayaMarkaTraditsionny5180',
              'tvorogMinskayaMarkaTraditsionny9180',
            ],
          },
          {
            name: 'Творог Бабушкина крынка 1%/5%/7%/10% 200г пачка',
            faces: 3,
            images: [
              'tvorogBabushkinaKrinka1200',
              'tvorogBabushkinaKrinka5200',
              'tvorogBabushkinaKrinka7200',
              'tvorogBabushkinaKrinka10200',
            ],
          },
          {
            name: 'Творог Cream Nuvo 9%/5% 200г пл.конт.',
            faces: 1,
            faceSpan: 1.375,
            height: 2,
            images: ['tvorogCreamNuvo95200'],
          },
          {
            name: 'Творог Cream Nuvo 9%/5% 380г пл.конт.',
            faces: 1,
            faceSpan: 1.375,
            height: 2,
            images: ['tvorogCreamNuvo95380'],
          },
          {
            name: 'Творог Молочная страна Домашний зернен 4% 400г контейнер',
            faces: 1,
            faceSpan: 1.75,
            images: ['tvorogMolochnayaStranaDomashniyZerneny4400'],
          },
          {
            name: 'Творог Молочная страна Домашний зернен 4% 500г ведро',
            faces: 1,
            faceSpan: 1.25,
            images: ['tvorogMolochnayaStranaDomashniyZerneny4500'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сметана в пленке различной жирности',
            faces: 8,
            faceSpan: 10,
            images: ['smetanaVPlenkeRazlichnoyZhirkosti'],
          },
          {
            name: 'Маргарины/спреды в асс-те',
            faces: 1,
            faceSpan: 2.5,
            images: ['margarinySpredyAssorte'],
          },
          {
            name: 'Масло топленое',
            faces: 1,
            faceSpan: 2.5,
            images: ['masloToplenoe'],
          },
          {
            name: 'Крем на растительных маслах De Olio',
            faces: 1,
            faceSpan: 1.25,
            images: ['kremNaRastitelnykhMaslakhDeOlio'],
          },
          {
            name: 'Масло сливочное',
            faces: 2,
            faceSpan: 5,
            images: ['masloSlivochnoe1', 'masloSlivochnoe2'],
          },
          {
            name: 'Масло сливочное Савушкин',
            faces: 1,
            faceSpan: 5,
            images: ['masloSlivochnoeSavushkin'],
          },
        ],
      },
    ],
  },
  {
    id: 'yogurt',
    title: 'Йогурты',
    color: '#e65100',
    background: '#fff1e3',
    shelves: [
      {
        products: [
          {
            name: 'Йогурт питьевой Савушкин Легкий в асс 415г бут.',
            faces: 5,
            faceSpan: 3.75,
            images: ['yogurtPitievoySavushkinLegkiyAss415'],
          },
          {
            name: 'Йогурт питьевой Савушкин в асс 415г бут',
            faces: 4,
            faceSpan: 3,
            images: ['yogurtPitievoySavushkinAss415'],
          },
          {
            name: 'Йогурт питьевой Оптималь в асс 415г бут',
            faces: 12,
            faceSpan: 9.25,
            images: ['yogurtPitievoyOptimalAss415'],
          },
          {
            name: 'Йогуртная группа Данон в асс',
            faces: 1,
            faceSpan: 7.5,
            images: ['yogurtnayaGruppaDanonAss'],
          },
          {
            name: 'Биойогурт/йогурт А2 АСАБЛИВЫ в асс 330г ст.бан',
            faces: 3,
            faceSpan: 2.625,
            height: 2,
            images: ['bioyogurtYogurtA2AsablivyAss330'],
          },
          {
            name: 'Напиток Молочный мир Йогофит в асс 420г бут',
            faces: 4,
            faceSpan: 3,
            images: ['napitokMolochnyyMirYogofitAss420'],
          },
          {
            name: 'Напиток йогуртный Молочный мир Узнай мир в асс 420г бут',
            faces: 4,
            faceSpan: 3,
            images: ['napitokYogurtnyyMolochnyyMirUznayMirAss420'],
          },
          {
            name: 'Йогурт Здравушка Греческий в асс 430г бут',
            faces: 2,
            faceSpan: 1.5,
            images: ['yogurtZdravushkaGrecheskiyAss430'],
          },
          {
            name: 'Йогурт питьевой Yoguru с пробиотиком в асс 320г бут',
            faces: 3,
            faceSpan: 2.25,
            images: ['yogurtPitievoyYoguruProbiotikAss320'],
          },
          {
            name: 'Йогурт Yoguru в асс 500г пюр пак',
            faces: 5,
            faceSpan: 3.75,
            images: ['yogurtYoguruAss500'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Йогурт Савушкин в асс 120г пл.ст',
            faces: 7,
            faceSpan: 5.5,
            height: 4,
            images: ['yogurtSavushkinAss120'],
          },
          {
            name: 'Йогурт TEOS Греческий в асс 250г пл. ст',
            faces: 5,
            faceSpan: 6.875,
            height: 2,
            images: ['yogurtTeosGrecheskiyAss250'],
          },
          {
            name: 'Йогурт Апети в асс 105г пл.ст',
            faces: 3,
            faceSpan: 3.5,
            height: 3,
            images: ['yogurtApetiAss105'],
          },
          {
            name: 'Йогуртная группа Данон в асс',
            faces: 1,
            faceSpan: 7.5,
            images: ['yogurtnayaGruppaDanonAss'],
          },
          {
            name: 'Биойогурт/йогурт А2 АСАБЛИВЫ в асс 330г ст.бан',
            faces: 3,
            faceSpan: 2.625,
            height: 2,
            images: ['bioyogurtYogurtA2AsablivyAss330'],
          },
          {
            name: 'Йогурт EPICA CRISPY в асс 140г пл.ст',
            faces: 3,
            faceSpan: 4.25,
            height: 2,
            images: ['yogurtEpicaCrispyAss140'],
          },
          {
            name: 'Йогурт Молочный мир Белорусский в асс 150-350г пл.ст',
            faces: 2,
            faceSpan: 2.375,
            height: 2,
            images: ['yogurtMolochnyyMirBeloruskiyAss150350'],
          },
          {
            name: 'Йогурт Yoguru в асс 310г пл.ст',
            faces: 3,
            faceSpan: 3.5,
            height: 2,
            images: ['yogurtYoguruAss310'],
          },
          {
            name: 'Йогурт Yoguru в асс 125г пл.ст',
            faces: 4,
            faceSpan: 3.25,
            height: 3,
            images: ['yogurtYoguruAss125'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Паста творожная Савушкин в асс 100г/120г пл.ст',
            faces: 5,
            faceSpan: 5.5,
            height: 3,
            images: ['pastaTvorozhnayaSavushkinAss100120'],
          },
          {
            name: 'Йогурт TEOS Греческий в асс 140г пл.ст',
            faces: 5,
            faceSpan: 6.875,
            height: 3,
            images: ['yogurtTeosGrecheskiyAss140'],
          },
          {
            name: 'Йогурт СуперКид в асс 103г пл.ст',
            faces: 4,
            faceSpan: 3.75,
            height: 3,
            images: ['yogurtSuperkidAss103'],
          },
          {
            name: 'Йогуртная группа Данон в асс',
            faces: 1,
            faceSpan: 7.5,
            images: ['yogurtnayaGruppaDanonAss'],
          },
          {
            name: 'Йогурт Беллакт Sweet Heart в асс 150г пл.ст',
            faces: 3,
            faceSpan: 2.75,
            height: 3,
            images: ['yogurtBellaktSweetHeartAss150'],
          },
          {
            name: 'Десерт творожный GRAND DUET в асс 135г пл.ст',
            faces: 3,
            faceSpan: 4.125,
            height: 2,
            images: ['desertTvorozhnyyGrandDuetAss135'],
          },
          {
            name: 'Йогурт Молочный мир Yogo-fruit в асс 150г пл.ст',
            faces: 2,
            height: 3,
            images: ['yogurtMolochnyyMirYogoFruitAss150'],
          },
          {
            name: 'Йогурт Yogo Bubble в асс 120г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['yogurtYogoBubbleAss120'],
          },
          {
            name: 'Йогурт Бабушкина крынка Creamy в асс 230г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['yogurtBabushkinaKrinkaCreamyAss230'],
          },
          {
            name: 'Йогурт Бабушкина крынка Детокс в асс 230г пл.ст',
            faces: 2,
            faceSpan: 2.375,
            height: 3,
            images: ['yogurtBabushkinaKrinkaDetoksAss230'],
          },
          {
            name: 'Йогурт Eco Greco Греческий в асс 230-310г пл.ст',
            faces: 2,
            faceSpan: 2.375,
            height: 3,
            images: ['yogurtEcoGrecoGrecheskiyAss230310'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Творог мягкий Савушкин Нежный 5% 125г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['tvorogMyagkiySavushkinNezhnyy5125'],
          },
          {
            name: 'Творог мягкий Савушкин Нежный обезжир 125г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['tvorogMyagkiySavushkinNezhnyyObezhir125'],
          },
          {
            name: 'Творог мягкий Минская марка 4% 150г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['tvorogMyagkiyMinskayaMarka4150'],
          },
          {
            name: 'Творог зерненый Минская марка 5% 140г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['tvorogZernenyMinskayaMarka5140'],
          },
          {
            name: 'Творог зерненый Ясь Белоус Вясковы 3% 200г пл.ст',
            faces: 1,
            faceSpan: 1.125,
            height: 3,
            images: ['tvorogZernenyYasBelousVyaskovy3200'],
          },
          {
            name: 'Творог зерненый Савушкин 5% 200г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['tvorogZernenySavushkin5200'],
          },
          {
            name: 'Творог зерненый Савушкин 5% 130г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['tvorogZernenySavushkin5130'],
          },
          {
            name: 'Творог зерненый Савушкин с наполнителем 130г пл.ст',
            faces: 4,
            faceSpan: 4.75,
            height: 3,
            images: ['tvorogZernenySavushkinSNapolnitelem130'],
          },
          {
            name: 'Сырок глазир ТОП шоколад 40г',
            faces: 1,
            height: 4,
            images: ['syrokGlazirTopShokolad40'],
          },
          {
            name: 'Сырок глазир ТОП клубника 40г',
            faces: 1,
            height: 4,
            images: ['syrokGlazirTopKlubnika40'],
          },
          {
            name: 'Сырок глазир ТОП малина в белой глазури 40г',
            faces: 1,
            height: 4,
            images: ['syrokGlazirTopMalinaVBeloyGlazuri40'],
          },
          {
            name: 'Сырок глазир ТОП черника в белой глазури 40г',
            faces: 1,
            height: 4,
            images: ['syrokGlazirTopChernikaVBeloyGlazuri40'],
          },
          {
            name: 'Сырок ТОПх2 карамель с печеньем 45г',
            faces: 1,
            height: 4,
            images: ['syrokTopKh2KaramelSPechenyem45'],
          },
          {
            name: 'Сырок ТОПх2 соленая карамель 45г',
            faces: 1,
            height: 4,
            images: ['syrokTopKh2SolenayaKaramel45'],
          },
          {
            name: 'Сырок ТОПх2 кокос 45г',
            faces: 1,
            height: 4,
            images: ['syrokTopKh2Kokos45'],
          },
          {
            name: 'Сырок глазир Ми-шу! 50г фольга',
            faces: 1,
            height: 2,
            images: ['syrokGlazirMiShu50Folga'],
          },
          {
            name: 'Сырок глазир Ми-шу!с какао 50г фольга',
            faces: 1,
            height: 2,
            images: ['syrokGlazirMiShuSKakao50Folga'],
          },
          {
            name: 'Сырки глазир Бабушкина крынка/Веселые внучата в асс 40-45г фольга/флоу-пак',
            faces: 3,
            faceSpan: 3.75,
            height: 3,
            images: ['syrkiGlazirBabushkinaKrinkaVeselyeVnuchataAss4045'],
          },
          {
            name: 'Сырки глазир Ясь Белоус/Клецкая крыначка 45г флоу-пак в асс',
            faces: 3,
            faceSpan: 3.75,
            height: 4,
            images: ['syrkiGlazirYasBelousKletskaKrinachkaAss45'],
          },
          {
            name: 'Сырок глазир Молочный мир в асс 40г флоу-пак',
            faces: 1,
            faceSpan: 1.25,
            height: 3,
            images: ['syrokGlazirMolochnyyMirAss40'],
          },
          {
            name: 'Пирожное Беллакт в асс 75-100г флоу-пак',
            faces: 3,
            faceSpan: 3.75,
            height: 3,
            images: ['pirozhnoeBellaktAss75100'],
          },
          {
            name: 'Пирожное с творогом с вафлей Беллакт 50г флоу-пак',
            faces: 2,
            faceSpan: 1.5,
            height: 3,
            images: ['pirozhnoeSTvorogomSVafleyBellakt50'],
          },
          {
            name: 'Торт Беллакт 200г флоу-пак',
            faces: 1,
            height: 3,
            images: ['tortBellakt200'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Крема творожные Беллакт в асс 200г пл.ст',
            faces: 3,
            faceSpan: 2.8125,
            height: 3,
            images: ['kremaTvorozhnyeBellaktAss200'],
          },
          {
            name: 'Десерт творожный Беллакт в асс-те 120г пл.ст',
            faces: 1,
            height: 3,
            images: ['desertTvorozhnyyBellaktAss120'],
          },
          {
            name: 'Крема творожные Венский завтрак в асс. 150г пл.ст',
            faces: 2,
            faceSpan: 1.875,
            height: 3,
            images: ['kremaTvorozhnyeVenskiyZavtrakAss150'],
          },
          {
            name: 'Десерты творожные Венский завтрак в асс 150г пл.ст.',
            faces: 4,
            faceSpan: 3.75,
            height: 3,
            images: ['desertyTvorozhnyeVenskiyZavtrakAss150'],
          },
          {
            name: 'Десерт творожный Венский завтрак взбит в асс 125г пл.ст',
            faces: 2,
            faceSpan: 2.375,
            height: 3,
            images: ['desertTvorozhnyyVenskiyZavtrakVzbitAss125'],
          },
          {
            name: 'Пудинг Минская марка в асс 160г пл.ст',
            faces: 1,
            faceSpan: 1.25,
            height: 3,
            images: ['pudingMinskayaMarkaAss160'],
          },
          {
            name: 'Сырок глазир Моя Аленка 40г',
            faces: 1,
            height: 4,
            images: ['syrokGlazirMoyaAlenka40'],
          },
          {
            name: 'Сырок глазир Любимая Коровка 40г',
            faces: 1,
            height: 4,
            images: ['syrokGlazirLyubimayaKorovka40'],
          },
          {
            name: 'Сырок глазир кокос-миндаль 40г/Сырок глазир Савушкин Юбилейный 40г',
            faces: 1,
            height: 4,
            images: [
              'syrokGlazirKokosMindal40',
              'syrokGlazirSavushkinYubileynyy40',
            ],
          },
          {
            name: 'Сырок глазир Чизкейк 40г/Сырок глазир Муравейник 40г',
            faces: 1,
            height: 4,
            images: ['syrokGlazirChizkeik40', 'syrokGlazirMuraveynik40'],
          },
          {
            name: 'Сырок глазир Брест Литовск крем-брюле 45г',
            faces: 1,
            height: 2,
            images: ['syrokGlazirBrestLitovskKremBryule45'],
          },
          {
            name: 'Сырок глазир Брест Литовск ваниль 45г/Сырок Брест Литовск с какао 45г',
            faces: 1,
            height: 2,
            images: ['syrokBrestLitovskVanilKakao45'],
          },
          {
            name: 'Сырок глазир Плюш ваниль в карамельной глазури 45г',
            faces: 1,
            height: 2,
            images: ['syrokGlazirPlyushVanilKaramelnoyGlazuri45'],
          },
          {
            name: 'Сырок глазир Плюш ванильный 45г',
            faces: 1,
            height: 2,
            images: ['syrokGlazirPlyushVanilnyy45'],
          },
          {
            name: 'Сырок глазир Плюш какао 45г',
            faces: 1,
            height: 2,
            images: ['syrokGlazirPlyushKakao45'],
          },
          {
            name: 'Сырки глазированные "Элитный, Белорусский, 1М Молочный, Минская марка, Молочная страна" в асс',
            faces: 6,
            faceSpan: 7.5,
            height: 4,
            images: [
              'syrokiGlazirovannyeAss1',
              'syrokBelorusskiyVanilin',
              'syrokMulazTvorozhnyyDesertKaramel',
            ],
          },
          {
            name: 'Десерты творожные 1М Молочный в асс 45-50г',
            faces: 1,
            faceSpan: 1.25,
            height: 4,
            images: ['desertyTvorozhnye1MMolochnyyAss4550'],
          },
          {
            name: 'Сырки глазир Тимоша/Творожкино в асс 60г флоу-пак',
            faces: 3,
            faceSpan: 3.75,
            height: 4,
            images: ['syrokiGlazirTimosha60', 'syrokiGlazirTvorozhkino60'],
          },
          {
            name: 'Пирожное бисквит Kinder Пингви/Молочный ломтик фольга',
            faces: 2,
            faceSpan: 2.5,
            height: 4,
            images: ['pirozhnoeBiskvitKinderPingviMolochnyyLomtikFolga'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Продукт творожный для запекания сладкий 1кг ведро Беллакт',
            faces: 1,
            faceSpan: 1.625,
            images: ['produktTvorozhnyyDlyaZapekaniyaSladkiy1kgBellakt'],
          },
          {
            name: 'Творог мягкий Славянские традиции 400г',
            faces: 1,
            images: ['tvorogMyagkiySlavyanskieTraditsii400'],
          },
          {
            name: 'Десерт шоколадная колбаса пленка/Визави в асс - 300г',
            faces: 1,
            images: [
              'desertShokoladnayaKolbasaPlenka300',
              'desertVizaviAss300',
            ],
          },
          {
            name: 'Продукт творожный Минская марка Снежок с маком 400г в.уп',
            faces: 1,
            faceSpan: 1.625,
            images: ['produktTvorozhnyyMinskayaMarkaSnezhekSMakom400'],
          },
          {
            name: 'Продукт творожный Молочные горки Тропический микс 180г флоу-пак',
            faces: 1,
            images: ['produktTvorozhnyyMolochnyeGorkiTropicheskiyMiks180'],
          },
          {
            name: 'Масса твор. Снов в асс. 250г флоу-пак',
            faces: 1,
            images: ['massaTvorSnovAss250'],
          },
          {
            name: 'Масса твор. Беллакт в асс 180г цел.уп',
            faces: 1,
            images: ['massaTvorBellaktAss180TselUp'],
          },
          {
            name: 'Десерт творожный Ляховичок Лакомка в асс 100-200г флоу-пак',
            faces: 1,
            images: ['desertTvorozhnyyLyakhovichokLakomkaAss100200'],
          },
          {
            name: 'Десерт Картошка / Сырки твор. Беллакт сладкий в асс 100г флоу-пак',
            faces: 1,
            images: [
              'desertKartoshkaFlowPack',
              'syrokTvorBellaktSladkiyAss100Vanilin',
              'syrokTvorBellaktSladkiyAss100Mango',
            ],
          },
          {
            name: 'Сырки твор. Молочная страна Любимый в асс 100г',
            faces: 1,
            images: ['syrkiTvorMolochnayaStranaLyubimyyAss100'],
          },
          {
            name: 'Сырки творожные Савушкин в асс 100г флоу-пак',
            faces: 2,
            images: [
              'syrkiTvorozhnyeSavushkinAss100FlowPack1',
              'syrkiTvorozhnyeSavushkinAss100FlowPack2',
            ],
          },
          {
            name: 'Йогурт Беллакт в асс 400г пленка',
            faces: 1,
            images: ['yogurtBellaktAss400Plenka'],
          },
          {
            name: 'Паста десертная Беллакт ChocoLoco в асс 250г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 2,
            images: ['pastaDesertnayaBellaktChocoLocoAss250'],
          },
          {
            name: 'Желе из творожной сыворотки Беллакт в асс 150г',
            faces: 1,
            faceSpan: 1.1875,
            height: 2,
            images: ['zheleIzTvorozhnoySyvorotkiBellaktAss150'],
          },
          {
            name: 'Венский завтрак 140г/Yoguru 150г в асс пл.ст',
            faces: 2,
            faceSpan: 2.375,
            height: 2,
            images: ['venskiyZavtrak140PlSt', 'yoguruAss150PlSt'],
          },
          {
            name: 'Желе со вкусом в асс 150г пл.ст ГМС Про',
            faces: 1,
            faceSpan: 1.1875,
            height: 2,
            images: ['zheleSoVkusomAss150PlStGMSPro'],
          },
          {
            name: 'Крема с творогом Buonissimo в асс 140-180-250г пл.ст',
            faces: 2,
            faceSpan: 2.375,
            height: 2,
            images: ['kremaSTvorogomBuonissimoAss140180250'],
          },
          {
            name: 'Пудинг молочный Гранд Десерт в асс 200-230г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 2,
            images: ['pudingMolochnyyGrandDesertAss200230'],
          },
          {
            name: 'Продукт йогуртный Fruttis Вкусный перерыв 175г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 2,
            images: ['produktYogurtnyyFruttisVkusnyyPereryv175'],
          },
          {
            name: 'Продукт йогуртный Fruttis в асс 180г пл.ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 2,
            images: ['produktYogurtnyyFruttisAss180PlSt'],
          },
          {
            name: 'Продукт йогуртный Fruttis сливочное лакомство 5%/Супер-экстра 8% в асс 115г',
            faces: 1,
            faceSpan: 1.875,
            height: 2,
            images: [
              'produktYogurtnyyFruttisSlivochnoeLakomstvo5SuperEkstra8Ass115',
            ],
          },
          {
            name: 'Пудинг Эрманн Эрмигурт/Нежный в асс 100г пл.ст',
            faces: 1,
            faceSpan: 1.875,
            images: [
              'pudingErmannErmigurtAss100PlSt',
              'pudingErmannNezhnyyAss100PlSt',
            ],
          },
          {
            name: 'Пудинг молочный Чудо в асс 125г пл.ст',
            faces: 1,
            faceSpan: 1.625,
            images: ['pudingMolochnyyChudoAss125PlSt'],
          },
          {
            name: 'Йогурт питьевой Савушкин Легкий в асс 900г п.бут',
            faces: 3,
            faceSpan: 3,
            images: ['yogurtPitievoySavushkinLegkiyAss900PBut'],
          },
          {
            name: 'Йогурт питьевой Савушкин в асс 900г бут',
            faces: 3,
            faceSpan: 3,
            images: ['yogurtPitievoySavushkinAss900But'],
          },
          {
            name: 'Йогурт питьевой ТМ Свежие Новости в асс 800г',
            faces: 2,
            faceSpan: 2.5,
            images: ['yogurtPitievoyTMSvezhieNovostiAss800'],
          },
          {
            name: 'Молочный мир Йогофит 950г бут',
            faces: 1,
            images: ['molochnyyMirYogofit950But'],
          },
        ],
      },
    ],
  },
  {
    id: 'health',
    title: 'ЗОЖ (здоровое питание)',
    color: '#827717',
    background: '#f6f4dc',
    shelves: [
      {
        products: [
          {
            name: 'Йогурт питьевой Оптималь без сахара, 2%, 415 г',
            faces: 1,
            images: ['yogurtPitievoyOptimalBezSakhara415'],
          },
          {
            name: 'Йогурт питьевой Бабушкина крынка без сахара, 1.5%, 430 г',
            faces: 1,
            images: ['yogurtPitievoyBabushkinaKrinkaBezSakhara15430'],
          },
          {
            name: 'Йогурт Бабушкина крынка земляника, без добавления сахара, 1.5%, 430 г',
            faces: 1,
            images: [
              'yogurtBabushkinaKrinkaZemlyanikaBezDobavleniyaSakhara15430',
            ],
          },
          {
            name: 'Биойогурт питьевой Parmalat безлактозный в асс 290 г',
            faces: 3,
            images: ['bioyogurtPitievoyParmalatBezlaktoznyyAss290'],
          },
          {
            name: 'Йогурт питьевой #Можно безлактозный в асс 430 г',
            faces: 2,
            images: ['yogurtPitievoyMozhnoBezlaktoznyyAss430'],
          },
          {
            name: 'Биойогурт питьевой АктиБио без сахара 1.8% в асс 260 г',
            faces: 3,
            images: ['bioyogurtPitievoyAktibioBezSakhara18Ass260'],
          },
          {
            name: 'Йогурт обог пробиотиком Yoguru 1.5% 320г пэт-бут',
            faces: 1,
            images: ['yogurtYoguruProbiotik15PetBut320'],
          },
          {
            name: 'Йогурт питьевой Dia Vita 1.5% 280 г',
            faces: 2,
            images: ['yogurtPitievoyDiaVita15280'],
          },
          {
            name: 'Коктейль YoMilk Ptotein 1,5% 200мл',
            faces: 2,
            height: 2,
            images: ['kokteylYoMilkPtotein15200'],
          },
          {
            name: 'Протеиновый коктейль Рогачевъ 210г ТБА',
            faces: 2,
            height: 2,
            images: ['kefirRogachevProtein210'],
          },
          {
            name: 'Коктейль молочный FitElit обезжиренный, протеиновый, 500 г',
            faces: 2,
            images: ['kokteylMolochnyyFitElitObezzhirennyyProteynovyy500'],
          },
          {
            name: 'EXPONENTA BIO-SKYR 3 в 1 500 г.',
            faces: 3,
            images: ['bioSkyrExponenta3v1500'],
          },
          {
            name: 'EXPONENTA кефирная 450г',
            faces: 1,
            images: ['kefirExponenta450'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Йогурт с бифидо. 1,5%, 125 г Yoguru',
            faces: 1,
            faceSpan: 2,
            height: 2,
            images: ['yogurtBifido15Yoguru125'],
          },
          {
            name: 'Йогурт PARMALAT Comfort безлактозный 3,5% без змж 130г',
            faces: 2,
            height: 3,
            images: ['yogurtParmalatComfortBezlaktoznyy35BezZmzh130'],
          },
          {
            name: 'Биойогурт Актибио без сахара 3% 130г',
            faces: 2,
            height: 2,
            images: ['bioyogurtAktibioBezSakhara3130'],
          },
          {
            name: 'Йогурт Молочный мир Греческий яблоко-злак-семена базилика 1,8% 140 г п/ст / Йогурт Молочный мир Греческий черника 1,8% 140 г п/ст / Йогурт Молочный мир Греческий маракуйя 1,8% 140 г п/ст',
            faces: 1,
            faceSpan: 0.9375,
            height: 3,
            images: ['yogurtGreekMolochnyyMir18140'],
          },
          {
            name: 'Йогурт греческий Epica натуральный, 2.5%, 130 г',
            faces: 1,
            faceSpan: 2,
            height: 2,
            images: ['yogurtGreekEpicaNatural25130'],
          },
          {
            name: 'Йогурт Эрмиг HYPER HIGH PROTEIN клубника без лактозы обогащен белком 0,4% 160 г п / Йогурт Эрмиг HYPER HIGH PROTEIN манго без лактозы обогащен белком 0,4% 160 г п ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 2,
            images: [
              'yogurtErmigHyperHighProteinKlubnika160',
              'yogurtErmigHyperHighProteinMango160',
            ],
          },
          {
            name: 'Пудинг Эрман HYPER HIGH PROTEIN со вкусом карамели без лактозы обогащен белком 1% / Пудинг Эрман HYPER HIGH PROTEIN со вкусом ванили без лактозы обогащен белком 1,5% / Пудинг Эрман HYPER HIGH PROTEIN со вкусом шоколада без лактозы обогащен белком 1%',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: [
              'pudingErmanHyperHighProteinKaramele',
              'pudingErmanHyperHighProteinVanil',
              'pudingErmanHyperHighProteinShokolad',
            ],
          },
          {
            name: 'Молочный коктейль Топ пауэр с высоким содержанием белка, 1%, 450 г',
            faces: 5,
            faceSpan: 6,
            images: ['kokteylMolochyyTopPauerProtein1450'],
          },
          {
            name: 'EXPONENTA BIO-SKYR 3 в 1 500 г.',
            faces: 3,
            images: ['bioSkyrExponenta3v1500'],
          },
          {
            name: 'EXPONENTA кефирная 450г',
            faces: 1,
            images: ['kefirExponenta450'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сметана Асаблівая А2 12%, 330 г',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['smetanaAsablivayaA212330'],
          },
          {
            name: 'Биойогурт Асаблівы А2 3.6%, 330 г',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['bioyogurtAsablivyA236330'],
          },
          {
            name: 'Йогурт Греческий 2% 140 г Рогачевъ стакан',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['yogurtGreek2Rogachev140Stakan'],
          },
          {
            name: 'Йогурт Греческий Eco Greco',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['yogurtGreekEcoGreco'],
          },
          {
            name: 'Йогурт Yoguru с бифидобактериями, 1.5%, 310 г',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['yogurtYoguruBifidobakterii15310'],
          },
          {
            name: 'Йогурт Yoguru Греческий, без сахара, 1.5%, 180 г',
            faces: 1,
            faceSpan: 1.25,
            height: 4,
            images: ['yogurtYoguruGreekBezSakhara15180'],
          },
          {
            name: 'Йогурт Молочный мир Белорусский, 2%, 150 г',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['yogurtMolochnyyMirBelorusskiy2150'],
          },
          {
            name: 'Йогурт греческий Teos натуральный 2% 250 г',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['yogurtGreekTeosNatural2250'],
          },
          {
            name: 'Йогурт густой Teos, греческий, 2 %, 140 г',
            faces: 1,
            faceSpan: 1.25,
            height: 3,
            images: ['yogurtGustoyTeosGreek2140'],
          },
          {
            name: 'TEOS PRO',
            faces: 3,
            images: ['kefirTeosPro'],
          },
          {
            name: 'TEOS PRO 250г бут',
            faces: 3,
            images: ['kefirTeosPro250'],
          },
          {
            name: 'Напиток Экспонента НОРМ-ПРО 250г бут',
            faces: 2,
            images: ['kefirExponentaNormPro250'],
          },
          {
            name: 'EXPONENTA NORM-PRO 500 г.',
            faces: 3,
            images: ['kefirExponentaNormPro500'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Молоко Асаблівае А2 пастеризованное, 3.6%, 0.75 л',
            faces: 1,
            faceSpan: 1.25,
            images: ['milkAsablivayeA2Pasterizovannoe36075'],
          },
          {
            name: 'Кефир Асаблівы А2, 3.6%, 0.75 кг',
            faces: 1,
            faceSpan: 1.25,
            images: ['kefirAsablivyA236075'],
          },
          {
            name: 'Молоко #Можно безлактозное пастеризованное, 3.2%, 0.93 л',
            faces: 1,
            faceSpan: 1.25,
            images: ['milkMozhnoBezlaktoznoePasterizovannoe32093'],
          },
          {
            name: 'Кефир #Можно безлактозный, 3.2%, 0.93 кг',
            faces: 1,
            faceSpan: 1.25,
            images: ['kefirMozhnoBezlaktoznyy32093'],
          },
          {
            name: 'Кефирный продукт БиоFit 2.5%, 0.95 кг',
            faces: 1,
            faceSpan: 1.25,
            images: ['kefirnyyProduktBioFit25095'],
          },
          {
            name: 'Кефирный продукт БиоFit 2.5%, 0.48 кг',
            faces: 1,
            images: ['kefirnyyProduktBioFit25048'],
          },
          {
            name: 'Сметана безлактозная «Молочные горки» в стакане 20%, 300 г.',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['smetanaBezlaktoznayaMolochnyeGorki20300'],
          },
          {
            name: 'Сметана 1М Молочный безлактозная, 20%, 380 г',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['smetana1MMolochnyyBezlaktoznaya20380'],
          },
          {
            name: 'Сыртвердый Active life безлактозный, 45%, 200 г',
            faces: 1,
            height: 2,
            images: ['syrTverdyyActiveLifeBezlaktoznyy45200'],
          },
          {
            name: 'Сыр сверхтвердый Danke Пармезан, 6 месяцев созревания, треугольник, 40%, 180 г',
            faces: 1,
            height: 2,
            images: ['syrSverkhtverdyyDankeParmesan180'],
          },
          {
            name: 'Сыр DANKE «Пармезан» 6 месяцев созревания, сверхтвердый 40%, 180 г.',
            faces: 1,
            height: 2,
            images: ['syrDankeParmesan180'],
          },
          {
            name: 'EXPONENTA FITNESS CHEESE без лактозы',
            faces: 2,
            height: 2,
            images: ['exponentaFitnessCheeseBezLaktozy'],
          },
          {
            name: 'Напиток кисломолочный Exponenta 250 г',
            faces: 5,
            height: 2,
            images: ['napitokKisloMolochyyExponenta250'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Молоко #Можно безлактозное стерилизованное, 3.2%, 1 л',
            faces: 1,
            faceSpan: 1.25,
            images: ['milkMozhnoBezlaktoznoeSterilizovannoe321'],
          },
          {
            name: 'Молоко стерилизованное "Молочный Мир" безлактозное 3.2% 1л',
            faces: 1,
            faceSpan: 1.25,
            images: ['milkSterilizovannyyMolochnyyMirBezlaktoznyy321'],
          },
          {
            name: 'Напиток молочный Parmalat Protein безлактозный ультрапастеризованный 1.8%  1л',
            faces: 3,
            faceSpan: 3.75,
            images: ['napitokMolochnyyParmalatProteinBezlaktoznyy181'],
          },
          {
            name: 'Молоко Parmalat Protein безлактозное, 1.8%, 0.5 л',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['milkParmalatProteinBezlaktoznoe1805'],
          },
          {
            name: 'Сливки Рогачевъ питьевые, безлактозные, стерилизованные, 11%, 0.2 л',
            faces: 1,
            height: 2,
            images: ['slivkiRogachevPitievyeBezlaktoznye1102'],
          },
          {
            name: 'Сырок творожный Active Protein 5%, 80 г',
            faces: 2,
            height: 2,
            images: ['syrokTvorozhnyyActiveProtein580'],
          },
          {
            name: 'Сырок глазир ТМ"Бабушкина крынка" черника б сах 18% 45г флоу-пак / Сырок глазир ТМ"Бабушкина крынка" б сах какао 18% 45 г флоу-пак',
            faces: 1,
            faceSpan: 0.75,
            height: 2,
            images: [
              'syrokGlazirBabushkinaKrynkaChernikaBezSakhara1845',
              'syrokGlazirBabushkinaKrynkaKakaoBezSakhara1845',
            ],
          },
          {
            name: 'Сырок глазированный Минская марка без сахара 45 г',
            faces: 1,
            height: 2,
            images: ['syrokGlazirovannyyMinskayaMarkaBezSakhara45'],
          },
          {
            name: 'Йогурт Exponenta Greek обезжиренный, без сахара, 150 г',
            faces: 3,
            height: 3,
            images: ['yogurtExponentaGreekObezzhirennyyBezSakhara150'],
          },
          {
            name: 'EXPONENTA HIGH-PRO 160г',
            faces: 2,
            height: 3,
            images: ['exponentaHighPro160'],
          },
          {
            name: 'EXPONENTA Экспотоник 500мл бут',
            faces: 3,
            images: ['kefirExponentaExpotonik500'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Planto Barista/Nemoloko 1л ТБА',
            faces: 5,
            faceSpan: 5,
            images: ['plantoBarista1lTba', 'nemoloko1lTba'],
          },
          {
            name: 'Молоко сгущенное безлактозное РОГАЧЕВЪ, 380г',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['milkSgushchennoeBezlaktoznoeRogachev380'],
          },
          {
            name: 'Масло топленое Белорусское сырь ГХИ 99% 200 г ст/бан / Масло сладкосливоч безлактозное 1М Молочный 82.5% / Масло сладкосливочное несоленое А2',
            faces: 1,
            faceSpan: 1.25,
            height: 3,
            images: [
              'masloToplenoe',
              'masloSladkoslivochBezlaktoznoe1MMolochnyy825',
              'masloSladkoslivochnoeNesolenoeA2',
            ],
          },
          {
            name: 'Творог мягкий Савушкин Нежный обезжир 125г пл.ст',
            faces: 1,
            faceSpan: 1.25,
            height: 4,
            images: ['tvorogMyagkiySavushkinNezhnyyObezhir125'],
          },
          {
            name: 'Йогурт МОЛОЧНЫЙ МИР Греческий 2%, без змж, 280г/Йогурт греческий Молочный Мир 2%, 500 г',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: [
              'yogurtMolochnyyMirGreek2BezZmzh280',
              'yogurtGreekMolochnyyMir2500',
            ],
          },
          {
            name: 'Творог безлактозный ActiVe life 5% ТМ Молочный мир (220 г)',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['tvorogBezlaktoznyyActiveLife5MolochnyyMir220'],
          },
          {
            name: 'Творог безлактозные «Молочные горки» 5%, 180 г.',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['tvorogBezlaktoznyeMolochnyeGorki5180'],
          },
          {
            name: 'Творог Молочные горки безлактоз 5% 350г пакет/Творог 1М безлактоз 5% 350г пакет',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: [
              'tvorogMolochnyeGorkiBezlaktoz5350',
              'tvorog1MBezlaktoz5350',
            ],
          },
          {
            name: 'Творог зерненый Ясь Белоус вясковы, обезжиренный, 200 г',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['tvorogZernennyyYasBelousVyaskovyObezzhirennyy200'],
          },
          {
            name: 'Творог А2 массовая доля жира 7%',
            faces: 1,
            faceSpan: 1.25,
            height: 2,
            images: ['tvorogA2MassovayaDolyaZhira7'],
          },
          {
            name: 'Exponenta творожная',
            faces: 3,
            height: 3,
            images: ['exponentaTvorozhnaya'],
          },
        ],
      },
    ],
  },
  {
    id: 'baby',
    title: 'Детское питание',
    color: '#c2185b',
    background: '#fce8ef',
    shelves: [
      {
        products: [
          {
            name: 'Каша молочная Беллакт 3% 150г пл ст',
            faces: 2,
            faceSpan: 2.5,
            height: 3,
            images: ['kashaMolochnayaBellakt3PlSt150g'],
          },
          {
            name: 'Каша молочная Беллакт в асс 207г т/пак',
            faces: 3,
            faceSpan: 2.375,
            height: 2,
            images: ['kashaMolochnayaBellaktAss207gTPak'],
          },
          {
            name: 'Каша (молочная, йогуртная) ФрутоНяня в асс 200мл т/пак',
            faces: 3,
            faceSpan: 1.875,
            height: 2,
            images: ['kashaFrutonyaAss200mlTPak'],
          },
          {
            name: 'Каша Агуша в асс д/п 190-200мл ТБА',
            faces: 2,
            faceSpan: 1.875,
            height: 2,
            images: ['kashaAgushaAssDP190200mlTba'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Молоко детское т/пак Депи, Беллакт (при отсутствии ставить Бабушкину крынку и Рогачевский КМК) 200-250г',
            faces: 8,
            faceSpan: 6.25,
            height: 2,
            images: [
              'milkDepi250',
              'milkBellakt200ml',
              'milkBabushkinaKrynka200',
              'milkRogachev200ml',
            ],
          },
          {
            name: 'Кефиры в асс ТБА',
            faces: 4,
            faceSpan: 2.5,
            height: 2,
            images: ['kefirAssortedTba1', 'kefirAssortedTba2'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Коктейль молочный Растишка в асс 2% д/п 210г т/пак',
            faces: 3,
            faceSpan: 1.875,
            height: 2,
            images: ['kokteylMolochnyyRastishkaAss2DP210gTPak'],
          },
          {
            name: 'Коктейли молочные 210г ТБА',
            faces: 5,
            faceSpan: 4.375,
            images: [
              'kokteylMolochnyyAss210gTba1',
              'kokteylMolochnyyAss210gTba2',
            ],
          },
          {
            name: 'Коктейль молочный ФрутоНяня в асс 200мл т/пак',
            faces: 4,
            faceSpan: 2.5,
            height: 2,
            images: ['kokteylMolochnyyFrutonyaAss200mlTPak'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Продукт к/м Актимуно Кидс в асс 95г п/бут',
            faces: 3,
            faceSpan: 1.875,
            height: 2,
            images: ['produktKmAktimunoKidsAss95gPBut'],
          },
          {
            name: 'Бифидопродукт Бифидин в асс 200г пл ст',
            faces: 4,
            faceSpan: 3.75,
            height: 2,
            images: ['bifidoproduktBifidinAss200gPlSt'],
          },
          {
            name: 'Продукт к/м Беллакт Биолакт в асс д/п 210г',
            faces: 4,
            faceSpan: 3.125,
            height: 3,
            images: ['produktKmBellaktBiolaktAssDP210g'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Йогурт питьевой Растишка 90/190г п/бут',
            faces: 2,
            faceSpan: 1.25,
            height: 2,
            images: ['yogurtPitevoyRastishka90190gPBut'],
          },
          {
            name: 'Йогурт Беллакт в асс д/п 210г ТБА',
            faces: 3,
            faceSpan: 2.5,
            height: 2,
            images: ['yogurtBellaktAssDP210gTba'],
          },
          {
            name: 'Йогурты/творожки Беллакт для детей пл.ст. 100г/Творог Рогачевъ от 6 месяцев до 3 лет 100г',
            faces: 6,
            faceSpan: 4.375,
            height: 3,
            images: [
              'yogurtTvorozhkiBellaktDlyaDeteyPlSt100g',
              'tvorogRogachevOt6MesyatsevDo3Let100g',
            ],
          },
        ],
      },
      {
        products: [
          {
            name: 'Йогурт Растишка в асс 70г 115-116г пл.ст.',
            faces: 2,
            faceSpan: 1.25,
            height: 2,
            images: [
              'yogurtRastishkaAss70gPlSt',
              'yogurtRastishkaAss115116gPlSt',
            ],
          },
          {
            name: 'Десерт ФрутоНяня/ФрутоKids в асс 90г',
            faces: 3,
            images: ['desertFrutonyaFrutoKidsAss90g'],
          },
          {
            name: 'Пюре Фиксики/Маша и Медведь 85г дой-пак',
            faces: 4,
            images: ['pureFixikiMashaMedved85gDoyPak'],
          },
          {
            name: 'Йогурт Бабушкина крынка в асс д/п 300г п/бут',
            faces: 2,
            faceSpan: 1.5,
            images: ['yogurtBabushkinaKrinkaAssDP300gPBut'],
          },
        ],
      },
    ],
  },
  {
    id: 'cheesePackaged',
    title: 'Сыры фасованные',
    color: '#b26a00',
    background: '#fff1dc',
    shelves: [
      {
        products: [
          {
            name: 'Сыр Беловежские сыры Чайная Роза с малиной и ароматом просекко 45% 200 г флоу-пак',
            faces: 1,
            faceSpan: 0.875,
            images: ['cheeseBelovezhskieChaynayaRozaMalinaProsekko200'],
          },
          {
            name: 'Сыр Тильзитский 45% фас 200 г ТМ Ясь Белоус',
            faces: 1,
            images: ['cheeseYasBelousTilzitsky200'],
          },
          {
            name: 'Сыр Ясь Белоус Белорусское золото 45% фас 200 г',
            faces: 1,
            images: ['cheeseYasBelousBelorusskoeZoloto200'],
          },
          {
            name: 'Сыр Ясь Белоус Российский молодой 50% фас 200 г',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseYasBelousRossiyskiyMolodoy200'],
          },
          {
            name: 'Сыр Кантали Ясь Белоус фас 30% 200 г',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseKantaliYasBelous200'],
          },
          {
            name: 'Сыр DANKE Костромской традиционный 45% 180 г флоу-пак',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseDankeKostromskoyTraditsionnyy180'],
          },
          {
            name: 'Сыр DANKE Герцог с пажитником 45% 180 г флоу-пак',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseDankeGercogPazhitnik180'],
          },
          {
            name: 'Сыр EXPONENTA Фитнес Чиз с кунжутом и льном 35% 165 г флоу-пак',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseExponentaFitnesKunzhutLen165'],
          },
          {
            name: 'Сыр EXPONENTA Фитнес Чиз с паприкой и морковью 35% 165 г флоу-пак',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseExponentaFitnesPaprikaMorkov165'],
          },
          {
            name: 'Сыр Молочный мир Active Life безлактозный 45% 200 г',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheeseMolochnyyMirActiveLifeBezlaktoznyy200'],
          },
          {
            name: 'Сыр Молочный мир Сливочный 50% 200 г полим уп',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseMolochnyyMirSlivochnyy200'],
          },
          {
            name: 'Сыр Молочный мир Сметанковый 50% 200 г флоу-пак',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseMolochnyyMirSmetankovyy200'],
          },
          {
            name: 'Сыр Молочный мир Легкий 20% 200 г флоу-пак',
            faces: 1,
            faceSpan: 1.275,
            images: ['cheeseMolochnyyMirLegkiy200'],
          },
          {
            name: 'Сыр Молочный мир Российский особый 50% 200 г полим уп',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseMolochnyyMirRossiyskiyOsobyy200'],
          },
          {
            name: 'Сыр Молочный мир Тильзитер 45% 200 г полим уп',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseMolochnyyMirTilziter200'],
          },
          {
            name: 'Сыр Молочный мир Голландский Премиум 45% 200 г флоу-пак',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseMolochnyyMirGollandskiyPremium200'],
          },
          {
            name: 'Сыр Бабушкина крынка Славянский 50% 180 г полим уп',
            faces: 1,
            faceSpan: 0.6875,
            images: ['cheeseBabushkinaKrinkaSlavyanskiy180'],
          },
          {
            name: 'Сыр ТМ Бабушкина крынка Белорусское золото 45% 180 г флоу-пак',
            faces: 1,
            faceSpan: 1.0625,
            images: ['cheeseBabushkinaKrinkaBelorusskoeZoloto180'],
          },
          {
            name: 'Сыр ТМ Бабушкина крынка Могучий Лев с ароматом топленого молока 45% 180 г флоу-пак',
            faces: 1,
            faceSpan: 1.0625,
            images: ['cheeseBabushkinaKrinkaMoguchiyLev180'],
          },
          {
            name: 'Сыр Альгерд Гауда GRAND 45% 250 г флоу-пак',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheeseAlgerdGaudaGrand250'],
          },
          {
            name: 'Сыр Альгерд Монарх 45% 250 г флоу-пак',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheeseAlgerdMonarh250'],
          },
          {
            name: 'Сыр Ян сыродел Альгерд Асьяго 45% 250 г флоу-пак',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheeseYanSyrodelAlgerdAsyago250'],
          },
          {
            name: 'Сыр Альгерд Пармезан классический 45% 250 г флоу-пак',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheeseAlgerdParmezanKlassicheskiy250'],
          },
          {
            name: 'Сыр Славянские традиции Сливочный 45% 200 г флоу-пак',
            faces: 1,
            faceSpan: 0.875,
            images: ['cheeseSlavyanskieTraditsiiSlivochnyy200'],
          },
          {
            name: 'Сыр Славянские традиции Тильзитер 45% 200 г флоу-пак',
            faces: 1,
            faceSpan: 0.875,
            images: ['cheeseSlavyanskieTraditsiiTilziter200'],
          },
          {
            name: 'Сыр Минская марка Гауда 45% 200 г флоу-пак',
            faces: 1,
            faceSpan: 0.875,
            images: ['cheeseMinskayaMarkaGauda200'],
          },
          {
            name: 'Сыр Минская марка Российский элит 45% 200 г флоу-пак',
            faces: 1,
            faceSpan: 0.875,
            images: ['cheeseMinskayaMarkaRossiyskiyElit200'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыр творожный Svezа Сливочный слайс нарез 60% 150 г полим уп',
            faces: 2,
            faceSpan: 3.125,
            images: ['cheeseTvorozhnyySvezaSlivochnyySlicenarez150'],
          },
          {
            name: 'Сыр творожный Svezа с прованскими травами слайс нарез 60% 150 г полим уп',
            faces: 2,
            faceSpan: 3.125,
            images: ['cheeseTvorozhnyySvezaProvansTravySlicenarez150'],
          },
          {
            name: 'Сыр плавленый Брест-Литовск Копченый 40% ломтевой слайс нарез 150 г полим уп',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheesePlavlenyyBrestLitovskKopchenyy150'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Сливочный слайс нарез 50% 130 г полим уп',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheesePolutverdyyBrestLitovskSlivochnyy130'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Классический слайс нарез 45% 130 г полим уп',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheesePolutverdyyBrestLitovskKlassicheskiy130'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Легкий слайс нарез 35% 130 г полим уп',
            faces: 2,
            faceSpan: 3.125,
            images: ['cheesePolutverdyyBrestLitovskLegkiy130'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Маасдам слайс нарез 45% 130 г полим уп',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheesePolutverdyyBrestLitovskMaasdam130'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Швейцарский слайс нарез с ароматом топленого молока 45%',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheesePolutverdyyBrestLitovskShveytsarskiy130'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Голландский слайс нарез 45% 130 г полим уп',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheesePolutverdyyBrestLitovskGollandskiy130'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Российский слайс нарез 50% 130 г полим уп',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheesePolutverdyyBrestLitovskRossiyskiy130'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Финский слайс нарез 45% 130 г полим уп',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheesePolutverdyyBrestLitovskFinskiy130'],
          },
          {
            name: 'Сыр Молочный мир Голландский Премиум 45% слайсер 150 г полим уп',
            faces: 1,
            faceSpan: 1.3125,
            images: ['cheeseMolochnyyMirGollandskiyPremiumSlicer150'],
          },
          {
            name: 'Сыр Молочный мир Российский особый слайс нарез 50% фас 150 г полим уп',
            faces: 1,
            faceSpan: 1.3125,
            images: ['cheeseMolochnyyMirRossiyskiyOsobyySlicenarez150'],
          },
          {
            name: 'Сыр Молочный мир Сметанковый слайс нарез 50% фас 150 г полим уп',
            faces: 1,
            faceSpan: 1.3125,
            images: ['cheeseMolochnyyMirSmetankovyySlicenarez150'],
          },
          {
            name: 'Сыр Поставы городок Сливочный 45% 150 г в уп',
            faces: 1,
            faceSpan: 1.1875,
            images: ['cheesePostavyGorodovSlivochnyy150'],
          },
          {
            name: 'Сыр Поставы городок Пармезан Гранд 45% 150 г полим уп',
            faces: 1,
            faceSpan: 1.1875,
            images: ['cheesePostavyGorodovParmezanGrand150'],
          },
          {
            name: 'Сыр Альгерд Пармезан Классический слайс нарез 45% 140 г полим уп',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheeseAlgerdParmezanKlassicheskiySlicenarez140'],
          },
        ],
      },
      {
        products: [
          {
            name: 'сыр творожный sveza сливочный 60% 350 г пл ст',
            faces: 1,
            faceSpan: 1.6125,
            height: 2,
            images: ['cheeseTvorozhnyySvezaSlivochnyy350'],
          },
          {
            name: 'Сыр творожный Svezа Сливочный 60% 150 г полим уп',
            faces: 1,
            faceSpan: 1.6125,
            height: 2,
            images: ['cheeseTvorozhnyySvezaSlivochnyy150'],
          },
          {
            name: 'Сыр творожный Svezа Легкий 35% 150 г пл ст',
            faces: 1,
            faceSpan: 1.6125,
            height: 2,
            images: ['cheeseTvorozhnyySvezaLegkiy150'],
          },
          {
            name: 'Сыр творожный Svezа с зеленью 60% 150 г полим уп',
            faces: 1,
            faceSpan: 1.6125,
            height: 2,
            images: ['cheeseTvorozhnyySvezaSZelenyu150'],
          },
          {
            name: 'Сыр творожный Svezа с авокадо 60% 150 г пл ст',
            faces: 1,
            faceSpan: 1.6125,
            height: 2,
            images: ['cheeseTvorozhnyySvezaSAvokado150'],
          },
          {
            name: 'Сыр творожный Svezа трюфель 60% 150 г пл ст',
            faces: 1,
            faceSpan: 1.6125,
            height: 2,
            images: ['cheeseTvorozhnyySvezaTryufel150'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Классический 45% 500 г флоу-пак',
            faces: 1,
            faceSpan: 1.2125,
            images: ['cheesePolutverdyyBrestLitovskKlassicheskiy500'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Классический нарез 45% брусок 200 г флоу-пак',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskKlassicheskiyBrusok200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Легкий нарез 35% брусок 200 г флоу-пак',
            faces: 2,
            faceSpan: 2,
            images: ['cheesePolutverdyyBrestLitovskLegkiyBrusok200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Маасдам нарез 45% брусок 200 г флоу-пак',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskMaasdamBrusok200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Швейцарский с аромат топленого молока 40% 200 г флоу',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskShveytsarskiy200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск с ароматом топленого молока нарез 45% брусок 200 г полим уп',
            faces: 1,
            images: [
              'cheesePolutverdyyBrestLitovskSAromatomToplenogoMolokaBrusok200',
            ],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Российский нарез 50% брусок 200 г флоу-пак',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskRossiyskiyBrusok200'],
          },
          {
            name: 'Сыр творожный Брест-Литовск Маасдам 40% (выдерж.6 мес) нарез брусок 200 г флоу-пак',
            faces: 1,
            images: ['cheeseTvorozhnyyBrestLitovskMaasdamVyderzh6MesBrusok200'],
          },
          {
            name: 'Сыр творожный Брест-Литовск Маасдам 40% (выдерж. 6 мес) 130 г полим уп',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheeseTvorozhnyyBrestLitovskMaasdamVyderzh6Mes130'],
          },
          {
            name: 'Сыр творожный Брест-Литовск Выдержанный экстра 45% (выдерж. 12 мес) 130 г полим уп',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheeseTvorozhnyyBrestLitovskVyderzhannyyEkstra130'],
          },
          {
            name: 'Сыр творожный Брест-Литовск Савъер 50% (выдерж. 4 мес) 130 г полим уп',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheeseTvorozhnyyBrestLitovskSaver130'],
          },
          {
            name: 'Сыр творожный Брест-Литовск Выдержанный (12 мес) тертый 45% 50 г полим уп',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheeseTvorozhnyyBrestLitovskVyderzhannyy12MesTertyy50'],
          },
          {
            name: 'Сыр творожный Брест-Литовск экстра выдержанный тертый 45% 300 г полим уп',
            faces: 1,
            faceSpan: 1.5625,
            images: ['cheeseTvorozhnyyBrestLitovskEkstraVyderzhannyyTertyy300'],
          },
          {
            name: 'Сыр Поставы городок Белорусское золото 45% 180 г полим уп',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheesePostavyGorodokBelorusskoeZoloto180'],
          },
          {
            name: 'Сыр Поставы городок Пармезан Гранд 45% 180 г полим уп',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheesePostavyGorodokParmezanGrand180'],
          },
          {
            name: 'Сыр Поставы городок Сметанковый 45% 180 г полим уп',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheesePostavyGorodokSmetankovyy180'],
          },
          {
            name: 'Сыр Поставы городок Cheddar Red 50% 180 г полим уп',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheesePostavyGorodokCheddarRed180'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыр творожный Svezа Воздушный сливочный 60% 150 г пл ст',
            faces: 1,
            faceSpan: 0.9375,
            height: 2,
            images: ['cheeseTvorozhnyySvezaVozdushnyySlivochnyy150'],
          },
          {
            name: 'Сыр творожный Svezа Воздушный с зеленью 60% 150 г пл ст',
            faces: 1,
            faceSpan: 0.9375,
            height: 2,
            images: ['cheeseTvorozhnyySvezaVozdushnyySZelenyu150'],
          },
          {
            name: 'Сыр творожный Svezа Воздушный с авокадо 60% 150 г пл ст',
            faces: 1,
            faceSpan: 0.9375,
            height: 2,
            images: ['cheeseTvorozhnyySvezaVozdushnyySAvokado150'],
          },
          {
            name: 'Сыр творожный Svezа Воздушный с паприкой 60% 150 г пл ст',
            faces: 1,
            faceSpan: 0.9375,
            height: 2,
            images: ['cheeseTvorozhnyySvezaVozdushnyySPaprikoy150'],
          },
          {
            name: 'Сыр творожный Svezа Воздушный с лососем 60% 120 г пл ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['cheeseTvorozhnyySvezaVozdushnyySLososem120'],
          },
          {
            name: 'Сыр творожный Svezа Воздушный с креветкой 60% 120 г пл ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 3,
            images: ['cheeseTvorozhnyySvezaVozdushnyySKrevetkoy120'],
          },
          {
            name: 'Сыр творожный Svezа Сливочный 50% 200 г пленка',
            faces: 1,
            faceSpan: 1.05,
            images: ['cheeseTvorozhnyySvezaSlivochnyy200'],
          },
          {
            name: 'Сыр творожный Svezа с прованскими травами 50% 200 г пленка',
            faces: 1,
            faceSpan: 1.05,
            images: ['cheeseTvorozhnyySvezaSProvanskimiTravami200'],
          },
          {
            name: 'Сыр творожный Svezа Сливочный 50% 100 г пленка',
            faces: 1,
            faceSpan: 0.675,
            images: ['cheeseTvorozhnyySvezaSlivochnyy100'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Сливочный 50% 500 г флоу-пак',
            faces: 1,
            faceSpan: 1.2125,
            images: ['cheesePolutverdyyBrestLitovskSlivochnyy500'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Сливочный нарез 50% брусок 200 г флоу-пак',
            faces: 2,
            faceSpan: 2,
            images: ['cheesePolutverdyyBrestLitovskSlivochnyyNarezBrusok200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Чеддер 45% брусок 200 г флоу-пак',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskCheddarBrusok200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Гауда 45% 200 г флоу-пак',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskGauda200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Финский нарез 45% брусок 200 г флоу-пак',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskFinskiyBrusok200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Монастырский нарез 45% брусок 200 г полим уп',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskMonastyrskiyBrusok200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Пошехонский нарез 45% брусок 200 г полим уп',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskPoshekhonskiyBrusok200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Голландский нарез 45% брусок 200 г флоу-пак',
            faces: 1,
            images: ['cheesePolutverdyyBrestLitovskGollandskiyBrusok200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Классический тертый 45% 200 г полим уп',
            faces: 1,
            faceSpan: 2.0625,
            images: ['cheesePolutverdyyBrestLitovskKlassicheskiyTertyy200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Традиционный тертый 45% 200 г полим уп',
            faces: 1,
            faceSpan: 2.0625,
            images: ['cheesePolutverdyyBrestLitovskTraditsionnyyTertyy200'],
          },
          {
            name: 'Сыр полутвердый Брест-Литовск Маасдам тертый 45% 200 г полим уп',
            faces: 1,
            faceSpan: 2.0625,
            images: ['cheesePolutverdyyBrestLitovskMaasdamTertyy200'],
          },
          {
            name: 'Сыр твердый Ян сыродел Пармезан классический терт 45% 180 г дой-пак',
            faces: 1,
            faceSpan: 1.75,
            images: ['cheeseYanSyrodelParmezanKlassicheskiyTertyy180'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыр мягкий Svezа Фета Нежная 40% 250 г полим уп',
            faces: 1,
            faceSpan: 1.75,
            images: ['cheeseMyagkiySvezaFetaNezhnaya250'],
          },
          {
            name: 'Сыр мягкий Svezа Брынза Нежная 40% 250 г полим уп',
            faces: 1,
            faceSpan: 1.75,
            images: ['cheeseMyagkiySvezaBrynzaNezhnaya250'],
          },
          {
            name: 'Сыр полутвердый Svezа Сулугуни 40% 350 г полим уп',
            faces: 1,
            faceSpan: 1.2,
            images: ['cheesePolutverdyySvezaSuluguni350'],
          },
          {
            name: 'Сыр полутвердый Svezа Моцарелла для пиццы 40% 350 г полим уп',
            faces: 1,
            faceSpan: 1.2,
            images: ['cheesePolutverdyySvezaMotsarellaDlyaPitstsy350'],
          },
          {
            name: 'Сыр полутвердый Svezа Сулугуни 40% 200 г полим уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePolutverdyySvezaSuluguni200'],
          },
          {
            name: 'Сыр полутвердый Svezа Моцарелла для пиццы 40% 200 г полим уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePolutverdyySvezaMotsarellaDlyaPitstsy200'],
          },
          {
            name: 'Сыр плавленый Ласковое лето сливочный 40% 350 г пл ст',
            faces: 1,
            faceSpan: 1.4625,
            images: ['cheesePlavlenyyLaskovoeLetoSlivochnyy350'],
          },
          {
            name: 'Сыр плавленый Ласковое лето сливочный вкус ветчины 40% 350 г пл ст',
            faces: 1,
            faceSpan: 1.4625,
            images: ['cheesePlavlenyyLaskovoeLetoSlivochnyyVkusVetchiny350'],
          },
          {
            name: 'Сыр плавленый Ласковое лето сливочный 40% 170 г пл ст',
            faces: 1,
            faceSpan: 1.4,
            images: ['cheesePlavlenyyLaskovoeLetoSlivochnyy170'],
          },
          {
            name: 'Сыр плавленый Ласковое лето вкус сыра копченого Минчанка 45% 170 г пл ст',
            faces: 1,
            faceSpan: 1.4,
            images: [
              'cheesePlavlenyyLaskovoeLetoVkusSyraKopchenogoMinchanka170',
            ],
          },
          {
            name: 'Сыр плавленый Ласковое лето вкус ветчина 40% 170 г пл ст',
            faces: 1,
            faceSpan: 1.4,
            images: ['cheesePlavlenyyLaskovoeLetoVkusVetchina170'],
          },
          {
            name: 'Сыр плавленый Ласковое лето Минчанка 45% 170 г пл ст',
            faces: 1,
            faceSpan: 1.4,
            images: ['cheesePlavlenyyLaskovoeLetoMinchanka170'],
          },
          {
            name: 'Сыр плавленый Ласковое лето вкус шоколад сладкий 30% 170 г пл ст',
            faces: 1,
            faceSpan: 1.4,
            images: ['cheesePlavlenyyLaskovoeLetoVkusShokoladSladkiy170'],
          },
          {
            name: 'Сыр плавленый Ласковое лето вкус маасдам 45% 170 г пл ст',
            faces: 1,
            faceSpan: 1.4,
            images: ['cheesePlavlenyyLaskovoeLetoVkusMaasdam170'],
          },
          {
            name: 'Сыр плавленый Ласковое лето сливочный вкус чеддер 40% 170 г пл ст',
            faces: 1,
            faceSpan: 1.4,
            images: ['cheesePlavlenyyLaskovoeLetoSlivochnyyVkusCheddar170'],
          },
          {
            name: 'Сыр плавленый Ласковое лето Орбита 30% 90 г фольга',
            faces: 1,
            faceSpan: 0.65,
            images: ['cheesePlavlenyyLaskovoeLetoOrbita90'],
          },
          {
            name: 'Сыр плавленый Ласковое лето Шоколадный сладкий 30% 90 г фольга',
            faces: 1,
            faceSpan: 0.65,
            images: ['cheesePlavlenyyLaskovoeLetoShokoladnyySladkiy90'],
          },
          {
            name: 'Сыр плавленый Ласковое лето Дружба 45% 90 г фольга',
            faces: 1,
            faceSpan: 0.65,
            images: ['cheesePlavlenyyLaskovoeLetoDruzhba90'],
          },
          {
            name: 'Сыр плавленый Ласковое лето Сливочный 40% 90 г фольга',
            faces: 1,
            faceSpan: 0.65,
            images: ['cheesePlavlenyyLaskovoeLetoSlivochnyy90'],
          },
          {
            name: 'Сыр плавленый Ласковое лето с ветчиной 40% 90 г фольга',
            faces: 1,
            faceSpan: 0.65,
            images: ['cheesePlavlenyyLaskovoeLetoSVetchinoy90'],
          },
          {
            name: 'Сыр плавленый Кобринские сыры Кобринский 40% 80 г фольга / Сыр плавленый Кобринские сыры Любительский 45% 80 г фольга',
            faces: 1,
            faceSpan: 0.5,
            height: 2,
            images: [
              'cheesePlavlenyyKobrinskieSyryKobrinskiy80',
              'cheesePlavlenyyKobrinskieSyryLyubitelskiy80',
            ],
          },
          {
            name: 'Сыр плавленый 1М Оршанский 30% 80 г фольга / Сыр плавленый 1М Любительский 45% 80 г фольга',
            faces: 1,
            faceSpan: 0.625,
            height: 2,
            images: [
              'cheesePlavlenyy1MOrshanskiy80',
              'cheesePlavlenyy1MLyubitelskiy80',
            ],
          },
          {
            name: 'Сыр плавленый 1М Дружба 55% 80 г фольга / Сыр плавленый 1М Кисломолочный 45% 80 г фольга',
            faces: 1,
            faceSpan: 0.625,
            height: 2,
            images: [
              'cheesePlavlenyy1MDruzhba80',
              'cheesePlavlenyy1MKislomolochnyy80',
            ],
          },
          {
            name: 'Сыр плавленый Hochland чизбургер 50% 200 г пл ст / Сыр плавленый Hochland грибы с луком 40% 230 г пл ст / Сыр плавленый Hochland индейка с прованскими травами 40% 230 г пл ст',
            faces: 1,
            faceSpan: 1.5625,
            height: 3,
            images: [
              'cheesePlavlenyyHochlandChizburger200',
              'cheesePlavlenyyHochlandGribySLukom230',
              'cheesePlavlenyyHochlandIndeykaSProvanskimiTravami230',
            ],
          },
          {
            name: 'Сыр творожный Bonfesto крем чиз креветки и зелень 65% 140 г полим уп / Сыр творожный Bonfesto крем чиз сливочный 65% 140 г полим уп',
            faces: 1,
            faceSpan: 1.625,
            height: 3,
            images: [
              'cheeseTvorozhnyyBonfestoKremChizKrevetkiIZelen140',
              'cheeseTvorozhnyyBonfestoKremChizSlivochnyy140',
            ],
          },
          {
            name: 'Сыр творожный Bonfesto крем чиз Balance с наполнителем со вкусом овощи гриль 65% / Сыр творожный Bonfesto крем чиз Balance песто и базилик 65% 140 г полим уп / Сыр творожный Bonfesto крем чиз с трюфелем 65% 140 г полим уп',
            faces: 1,
            faceSpan: 1.625,
            height: 3,
            images: [
              'cheeseTvorozhnyyBonfestoKremChizBalanceOvoshchiGril65',
              'cheeseTvorozhnyyBonfestoKremChizBalancePestoIBazilik140',
              'cheeseTvorozhnyyBonfestoKremChizSTrufelem140',
            ],
          },
          {
            name: 'Сыр творожный Bonfesto крем чиз воздушный лосось 65% 125 г полим уп / Сыр творожный Bonfesto крем чиз воздушный песто и базилик 65% 125 г полим уп',
            faces: 1,
            faceSpan: 0.9375,
            height: 2,
            images: [
              'cheeseTvorozhnyyBonfestoKremChizVozdushnyyLosos125',
              'cheeseTvorozhnyyBonfestoKremChizVozdushnyyPestoIBazilik125',
            ],
          },
          {
            name: 'Сыр творожный Умалат Рибли с аджикой 60% 130 г пл ст / Сыр мягкий творожный Умалат Рибли с хреном и чесноком 60% 130 г пл ст / Сыр творожный Умалат Рибли с травами 60% 130 г пл ст / Сыр творожный Умалат Рибли со славной сочью 60% 130 г пл ст',
            faces: 1,
            faceSpan: 0.975,
            height: 4,
            images: [
              'cheeseTvorozhnyyUmalatRibliSAdzhikoy130',
              'cheeseMyagkiyTvorozhnyyUmalatRibliSKhrenomIChesnokom130',
              'cheeseTvorozhnyyUmalatRibliSTravami130',
              'cheeseTvorozhnyyUmalatRibliSoSlavnoySochyu130',
            ],
          },
          {
            name: 'Сыр творожный Виолетта с зеленью 70% 140 г пл ст / Сыр творожный Виолетта с креветками 70% 140 г пл ст / Сыр творожный Виолетта шоколадный 50% 140 г пл ст / Сыр творожный Виолетта Сливочный 70% 140 г пл ст',
            faces: 1,
            faceSpan: 1.1875,
            height: 4,
            images: [
              'cheeseTvorozhnyyViolettaSZelenyu140',
              'cheeseTvorozhnyyViolettaSKrevetkami140',
              'cheeseTvorozhnyyViolettaShokoladnyy140',
              'cheeseTvorozhnyyViolettaSlivochnyy140',
            ],
          },
          {
            name: 'Сыр мягкий Bonfesto Рикотта 40% 250 г пл ст / Сыр мягкий Bonfesto Рикотта Balance 25% 220 г полим уп',
            faces: 1,
            faceSpan: 1.375,
            height: 2,
            images: [
              'cheeseMyagkiyBonfestoRikotta250',
              'cheeseMyagkiyBonfestoRikottaBalance220',
            ],
          },
          {
            name: 'Сыр мягкий Bonfesto Рикотта лимон 40% 125 г полим уп / Сыр мягкий Bonfesto Рикотта малина 40% 125 г полим уп / Сыр мягкий Bonfesto Рикотта соленая карамель 40% 125 г полим уп / Сыр мягкий Bonfesto Рикотта персик 40% 125 г полим уп',
            faces: 1,
            faceSpan: 1.1875,
            height: 4,
            images: [
              'cheeseMyagkiyBonfestoRikottaLimon125',
              'cheeseMyagkiyBonfestoRikottaMalina125',
              'cheeseMyagkiyBonfestoRikottaSolenaKaramel125',
              'cheeseMyagkiyBonfestoRikottaPersik125',
            ],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыр полутвердый Svezа Моцарелла тертый 40% фас 200 г полим уп',
            faces: 1,
            faceSpan: 2.5,
            images: ['cheesePolutverdyySvezaMotsarellaTertyy200'],
          },
          {
            name: 'Сыр мягкий Svezа Моцарелла мягкий 45% 150 г мультивак',
            faces: 1,
            faceSpan: 1.8125,
            images: ['cheeseMyagkiySvezaMotsarellaMyagkiy150'],
          },
          {
            name: 'Сыр мягкий Svezа Моцарелла 45% 100 г мультивак',
            faces: 1,
            faceSpan: 1.8125,
            images: ['cheeseMyagkiySvezaMotsarella100'],
          },
          {
            name: 'Сыр мягкий Svezа Моцарелла мини 45% 100 г мультивак',
            faces: 1,
            faceSpan: 1.8125,
            images: ['cheeseMyagkiySvezaMotsarellaMini100'],
          },
          {
            name: 'Сыр Bonfesto Моцарелла 12 шариков 45% 100 г пленка / Сыр Galbani Моцарелла 45% 125 г пленка',
            faces: 1,
            faceSpan: 1.75,
            height: 2,
            images: [
              'cheeseBonfestoMotsarella12Sharikov100',
              'cheeseGalbaniMotsarella125',
            ],
          },
          {
            name: 'Сыр мягкий Bonfesto BALANCE Моцарелла MAXI 30% 100 г пленка / Сыр мягкий Bonfesto BALANCE Моцарелла MINI 30% 100 г пленка',
            faces: 1,
            faceSpan: 1.75,
            height: 2,
            images: [
              'cheeseMyagkiyBonfestoBalanceMotsarellaMaxi100',
              'cheeseMyagkiyBonfestoBalanceMotsarellaMini100',
            ],
          },
          {
            name: 'Сыр полутвердый Верхний луг Моцарелла для пиццы нарез 40% 200 г полим уп',
            faces: 1,
            faceSpan: 2,
            images: [
              'cheesePolutverdyyVerhniyLugMotsarellaDlyaPitstsyNarez200',
            ],
          },
          {
            name: 'Сыр колбасный Ласковое лето Минчанка копч плавлен 40% вес 1 кг пленка',
            faces: 1,
            faceSpan: 0.625,
            images: ['cheeseKolbasnyyLaskovoeLetoMinchankaKopchPlavlen1Kg'],
          },
          {
            name: 'Сыр колбасный Ласковое лето Минчанка копченый плавлен 40% 300 г пленка',
            faces: 1,
            faceSpan: 1.875,
            images: ['cheeseKolbasnyyLaskovoeLetoMinchankaKopchenyyPlavlen300'],
          },
          {
            name: 'Продукт плавленый Хуторской копч 40% 300 г парафин',
            faces: 1,
            faceSpan: 0.75,
            images: ['produktPlavlenyyHutorskoyKopch300'],
          },
          {
            name: 'Сыр сливочный Pretto мягкий 50% 200 г пл ст / Сыр мягкий UNAGRANDE крем чиз сливочный без лактозы 70% 140 г пл ст / Сыр мягкий UNAGRANDE Маскарпоне без лактозы 80% 250 г пл ст',
            faces: 1,
            faceSpan: 1.4375,
            height: 3,
            images: [
              'cheeseSlivochnyyPrettoMyagkiy200',
              'cheeseMyagkiyUnagrandeKremChizSlivochnyyBezLaktozy140',
              'cheeseMyagkiyUnagrandeMaskarponeBezLaktozy250',
            ],
          },
          {
            name: 'Сыр мягкий Santabene Маскарпоне 80% 250 г полим уп / Сыр мягкий Bonfesto Маскарпоне 78% 500 г полим уп / Сыр мягкий Bonfesto Маскарпоне 78% 250 г пл ст',
            faces: 1,
            faceSpan: 1.375,
            height: 3,
            images: [
              'cheeseMyagkiySantabeneMaskarpone250',
              'cheeseMyagkiyBonfestoMaskarpone500',
              'cheeseMyagkiyBonfestoMaskarpone250',
            ],
          },
          {
            name: 'Сыр творожный Bonfesto крем чиз сливочный 70% 400 г полим уп / Сыр творожный Bonfesto крем чиз экстражирный 70% 400 г полим уп',
            faces: 1,
            faceSpan: 1.625,
            height: 2,
            images: [
              'cheeseTvorozhnyyBonfestoKremChizSlivochnyy400',
              'cheeseTvorozhnyyBonfestoKremChizEkstrazhirnyy400',
            ],
          },
          {
            name: 'Сыр творожный Cream Nuvo Профессион 65% 200 г контейнер / Сыр творожный Cream Nuvo Профессион 65% 380 г полим уп',
            faces: 1,
            faceSpan: 1.4,
            height: 3,
            images: [
              'cheeseTvorozhnyyCreamNuvoProfession200',
              'cheeseTvorozhnyyCreamNuvoProfession380',
            ],
          },
          {
            name: 'Сыр плавленый Hochland ФЕТАКСА 45% 200 г полим уп / Сыр мягкий Аристей Фету 45% 250 г пл ст / Сыр рассольный Аристей Брынза 45% 250 г пл ст / Сыр плавленый Ян сыродел PHILADELPHIA Classic 60% 180 г пакет',
            faces: 1,
            faceSpan: 1.625,
            height: 4,
            images: [
              'cheesePlavlenyyHochlandFetaksa200',
              'cheeseMyagkiyAristeyFetu250',
              'cheeseRassolnyyAristeyBrynza250',
              'cheesePlavlenyyYanSyrodelPhiladelphiaClassic180',
            ],
          },
          {
            name: 'Сыр мягкий Chef Works 10% 800 г плоток / Сыр творожный Савушкин Ногеса сливочный 65% 1 кг ведро / Сыр мягкий Chef Works 40% 800 г плоток',
            faces: 1,
            faceSpan: 1.65,
            height: 3,
            images: [
              'cheeseMyagkiyChefWorks10Percent800',
              'cheeseTvorozhnyySavushkinNogesaSlivochnyy1Kg',
              'cheeseMyagkiyChefWorks40Percent800',
            ],
          },
          {
            name: 'Сыр полутвердый Верхний луг Моцарелла Чильеджини копченый 45% 145 г полим уп / Сыр полутвердый Bonfesto Проволета копченый 45% 120 г дой-пак',
            faces: 1,
            faceSpan: 1.875,
            height: 2,
            images: [
              'cheesePolutverdyyVerhniyLugMotsarellaChiledzhiniKopchenyy145',
              'cheesePolutverdyyBonfestoProvolettaKopchenyy120',
            ],
          },
          {
            name: 'Продукт белково-жировой Molodo balance Косичка копченая 40% 235 г полим уп',
            faces: 1,
            faceSpan: 2.25,
            images: [
              'produktBelkovoZhirovoyMolodoBalanceKosichkaKopchenaya235',
            ],
          },
          {
            name: 'Сыр копченый Броварский сыр Чечил 43% 100 г полим уп / Сыр копченый Броварский сыр Косичка сырная 43% 100 г полим уп / Сыр рассольный Броварский сыр Чечил 45% 100 г полим уп',
            faces: 1,
            faceSpan: 2.5,
            height: 3,
            images: [
              'cheeseKopchenyyBrovarskiySyrChechil43',
              'cheeseKopchenyyBrovarskiyKosichkaSyrnaya43',
              'cheeseRassolnyyBrovarskiySyrChechil45',
            ],
          },
          {
            name: 'Сыр Молочное утро Коса копченый 95 г флоу-пак / Сыр рассольный Сырагор Косичка сырная копч 43% 100 г полим уп / Сыр Сочинский Косичка копченый 100 г флоу-пак',
            faces: 1,
            faceSpan: 2.5,
            height: 3,
            images: [
              'cheeseMolochnoeUtroKosaKopchenyy95',
              'cheeseRassolnyySyragorKosichkaSyrnayaKopch43',
              'cheeseSochinskiyKosichkaKopchenyy100',
            ],
          },
          {
            name: 'Продукт плавленый Хуторской Джили копч 40% 100 г в/уп / Продукт плавленый Хуторской Джили копч с зеленью и чесноком 40% 100 г полим уп / Продукт плавленый Хуторской Джили копч с вялеными томатами 40% 100 г полим уп',
            faces: 1,
            faceSpan: 1.25,
            height: 3,
            images: [
              'produktPlavlenyyHutorskoyDzhiliKopch100',
              'produktPlavlenyyHutorskoyDzhiliKopchSZelenyuIChesnokom100',
              'produktPlavlenyyHutorskoyDzhiliKopchSVyalenymiTomatami100',
            ],
          },
          {
            name: 'Сыр OCKAP К пиву копч 45% 50 г в/уп / Сыр полутвердый Джили Глубокский к пиву копч 50% 100 г пакет',
            faces: 1,
            faceSpan: 1.6875,
            height: 2,
            images: [
              'cheeseOckapKPivuKopch50',
              'cheesePolutverdyyDzhiliGlubokskiyKPivuKopch100',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'cheeseWeighted',
    title: 'Сыры весовые, стеллаж 1',
    color: '#6d4c41',
    background: '#f2e8e3',
    shelves: [
      {
        products: [
          {
            name: 'Сыр мягкий Supreme с бел плюс 60% 125 г булбул',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheeseMyagkiySupremeSBelPlus125'],
          },
          {
            name: 'Сыр мягкий President Le Grenier Extra Fondant с бел плюс 60% 200 г бум уп',
            faces: 1,
            faceSpan: 1.75,
            images: ['cheesePresidentLeGrenierExtraFondant200'],
          },
          {
            name: 'Крем-сыр Cheese Pleasure с голубой плесенью 70 г полим уп',
            faces: 1,
            faceSpan: 0.975,
            images: ['creamCheesePleasureBlueMold70'],
          },
          {
            name: 'Крем-сыр Cheese Pleasure Блю с голубой плесенью и миндалем 70 г пл ст',
            faces: 1,
            faceSpan: 0.975,
            images: ['creamCheesePleasureBleuBlueMoldAlmond70'],
          },
          {
            name: 'Крем-сыр Слайс-сметан. 1908 DORBLU а ля сметан с голубой плесенью 55% 80 г пл ст',
            faces: 1,
            faceSpan: 0.975,
            images: ['creamCheeseDorbluSlicedSmetana80'],
          },
          {
            name: 'Сыр NATURA SELECTION Blue Cheese с голубой плесенью 50% 100 г полим уп',
            faces: 1,
            faceSpan: 0.8125,
            images: ['cheeseNaturaSelectionBlueCheese100'],
          },
          {
            name: 'Сыр мягкий President Royal bleu с голубой плесенью 55% 125 г полим уп',
            faces: 1,
            faceSpan: 1.5,
            images: ['cheeseMyagkiyPresidentRoyalBleu125'],
          },
          {
            name: 'Сыр Galbani с голубой плесенью 62% 125 г полим уп',
            faces: 1,
            faceSpan: 1.5,
            images: ['cheeseGalbaniBlueCheese125'],
          },
          {
            name: 'Сыр Mozer с голубой благородной плесенью 50% 100 г газул',
            faces: 1,
            faceSpan: 1.325,
            images: ['cheeseMozerBlueCheese100'],
          },
          {
            name: 'Сыр Рокфорти с голубой плесенью 55% 130 г газул',
            faces: 1,
            faceSpan: 1.325,
            images: ['cheeseRokfortiBlueCheese130'],
          },
          {
            name: 'Сыр TEMPLIER с голубой плесенью 55% 130 г газул',
            faces: 1,
            faceSpan: 1.875,
            images: ['cheeseTemplierBlueCheese130'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыр мягкий МОНБРИ сливочный с бел плес 50% 125 г бум уп',
            faces: 1,
            images: ['cheeseMyagkiyMonbriSlivochnyyBelPles125'],
          },
          {
            name: 'Сыр мягкий МОНБРИ с пажитником с бел плес 50% 125 г бум уп',
            faces: 1,
            images: ['cheeseMyagkiyMonbriPazhitnikBelPles125'],
          },
          {
            name: 'Сыр мягкий МОНБРИ с пажитником с бел плес 50% 125 г бум уп',
            faces: 1,
            images: ['cheeseMyagkiyMonbriPazhitnikBelPles125'],
          },
          {
            name: 'Сыр мягкий Grand Plaisir Камамбер с бел плес 50% 125 г бум уп',
            faces: 1,
            faceSpan: 1.3125,
            images: ['cheeseMyagkiyGrandPlaisirCamembertBelPles125'],
          },
          {
            name: 'Сыр мягкий Grand Plaisir Бри с бел плес 50% 125 г бум уп',
            faces: 1,
            faceSpan: 1.3125,
            images: ['cheeseMyagkiyGrandPlaisirBrieBelPles125'],
          },
          {
            name: 'Сыр мягкий VITALAT Камамбер 45% 125 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMyagkiyVitalatCamembert45125'],
          },
          {
            name: 'Сыр мягкий VITALAT Камамбер 45% 125 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMyagkiyVitalatCamembert45125'],
          },
          {
            name: 'Сыр мягкий VITALAT Бри 60% 125 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMyagkiyVitalatBrie60125'],
          },
          {
            name: 'Сыр мягкий President Камамбер с бел плес 45% брусок 125 г бум уп',
            faces: 1,
            faceSpan: 1.1125,
            images: ['cheeseMyagkiyPresidentCamembert45125'],
          },
          {
            name: 'Сыр мягкий President Petit Brie с бел плес 60% брусок 125 г бум уп',
            faces: 1,
            faceSpan: 1.1125,
            images: ['cheeseMyagkiyPresidentPetitBrie60125'],
          },
          {
            name: 'Сыр мягкий DANKE Камамбер с бел плес 50% 125 г бум уп',
            faces: 1,
            images: ['cheeseMyagkiyDankeCamembert50125'],
          },
          {
            name: 'Сыр мягкий DANKE Камамбер с трюфелем с бел плес 50% 100 г бум уп',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseMyagkiyDankeCamembertTruffle50100'],
          },
          {
            name: 'Сыр мягкий BERGER Camembert с бел плес 50% 125 г картбул',
            faces: 1,
            faceSpan: 1.1875,
            images: ['cheeseMyagkiyBergerCamembert50125'],
          },
          {
            name: 'Сыр мягкий TEMPLIER Камамбер с белой плесенью 50% 125 г бум уп',
            faces: 1,
            faceSpan: 1.1875,
            images: ['cheeseMyagkiyTemplierCamembertWhiteMold50125'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыр President Снэк а ля франсез с бел плес 60% 170 г пл ст / Сыр мягкий President RED SNACK с красн плес 60% 90 г пл ст',
            faces: 1,
            faceSpan: 0.625,
            height: 2,
            images: ['cheesePresidentSnackALaFrancaise60170'],
          },
          {
            name: 'Сыр President Бри с бел плес 60% 200 г полим уп / Сыр ВЮРД Инстербург Классический с голубой благородной плесенью 50% 100 г бум уп / Сыр NATURA SELECTION Бри с бел плес с трюфелем 50% 100 г бум уп / Сыр мягкий DANKE Бри с бел плес 50% 125 г бум уп / Сыр ДОРБЛЮ с голубой плесенью 50% 100 г полим уп',
            faces: 1,
            faceSpan: 1.25,
            height: 6,
            images: [
              'cheeseMyagkiyPresidentBrie60200',
              'cheeseVurdInsterburgClassicBlueMold100',
              'cheeseNaturaSelectionBrieTruffle50100',
              'cheeseMyagkiyDankeBrie50125',
              'cheeseDorbluBlueMold100',
            ],
          },
          {
            name: 'Сыр NATURA SELECTION Бри с бел плес 60% 125 г бум уп / Сыр White Cheese from Zhukovka Камамбер Белый сыр из Жуковки 50% 125 г бум уп / Сыр NATURA SELECTION Камамбер с бел плес 50% 125 г бум уп / Сыр White Cheese from Zhukovka Камамбер с белой плесенью для гриля 50% 125 г бум уп / Сыр White Cheese from Zhukovka Бри Белый сыр из Жуковки 60% 125 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            height: 5,
            images: [
              'cheeseNaturaSelectionBrie60125',
              'cheeseWhiteCheeseZhukovkaCamembertBeliy50125',
              'cheeseNaturaSelectionCamembert50125',
              'cheeseWhiteCheeseZhukovkaCamembertGrill50125',
              'cheeseWhiteCheeseZhukovkaBrie60125',
            ],
          },
          {
            name: 'Сырная тарелка Вкусный стандарт Для тебя Сказочный вояж 185 г полим уп / Сырная тарелка Вкусный стандарт Для тебя Синие звезд 185 г полим уп / Сырная тарелка Вкусный стандарт Вишный Вечер 115 г полим уп',
            faces: 1,
            faceSpan: 2.5,
            height: 3,
            images: ['cheesePlateVkusnyyStandartSkazochnyyVoyazh185'],
          },
          {
            name: 'Сырная тарелка Вкусный стандарт Сырная тарелка N7 185 г полим уп / Сырная тарелка Вкусный стандарт Десертная сырная тарелка Особый вечер 120 г поли / Сырный набор ТМ"Бабушкина крынка" Элитная сырная коллекция 600 г бум уп',
            faces: 1,
            faceSpan: 3.125,
            height: 3,
            images: ['cheesePlateVkusnyyStandartN7185'],
          },
          {
            name: 'Сыры весовые с голубой и белой плесенью (п-ки Лакталис, ММ3-1, Шедевры вкуса) / Сыры весовые выдержанные (пармезан, маасдам и др)',
            faces: 1,
            faceSpan: 3.75,
            height: 2,
            images: ['cheeseWeightedBlueWhiteMold', 'cheeseWeightedAged'],
          },
          {
            name: 'Сыры весовые Брест-Литовск (Савъер, Мезан, Выдержанный)',
            faces: 1,
            faceSpan: 2.5,
            images: ['cheeseWeightedBrestLitovskSavierMezanVyderzhannyy'],
          },
        ],
      },
    ],
  },
  {
    id: 'cheeseWeighted2',
    title: 'Сыры весовые, стеллаж 2',
    color: '#6d4c41',
    background: '#f2e8e3',
    shelves: [
      {
        products: [
          {
            name: 'Сыр Альгерд Джюгас колотый 45% 150г полим уп',
            faces: 1,
            faceSpan: 1.75,
            images: ['cheeseAlherdDzhyugasKolotyy45150'],
          },
          {
            name: 'Сыр Альгерд Пармезан Классический 45% (выдержанный 6 мес) колотый 150 г полим уп',
            faces: 1,
            faceSpan: 1.75,
            images: ['cheeseAlherdParmesanClassicKolotyy45150'],
          },
          {
            name: 'Сыр Альгерд GOJUS выдерж 45% копченый 150 г полим уп',
            faces: 1,
            faceSpan: 1.75,
            images: ['cheeseAlherdGojusVyderzhKopchenyy45150'],
          },
          {
            name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 6мес) 100 г в уп',
            faces: 1,
            faceSpan: 1.75,
            images: ['cheeseDankeSverhtverdyyParmesan6M100'],
          },
          {
            name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 9 мес) копченый 100 г полим уп',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheeseDankeParmesan9MKopchenyy100'],
          },
          {
            name: 'Сыр сверхтвердый ПАРМЕЗАН 40% копченый 100 г полим уп',
            faces: 1,
            faceSpan: 2.375,
            images: ['cheeseSverhtverdyyParmesanKopchenyy100'],
          },
          {
            name: 'Сыр сверхтвердый ПАРМЕЗАН 40% брусок 180 г полим уп',
            faces: 1,
            images: ['cheeseSverhtverdyyParmesanBrusok180'],
          },
          {
            name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 9 мес) брусок 180 г полим уп',
            faces: 1,
            images: ['cheeseDankeParmesan9MBrusok180'],
          },
          {
            name: 'Сыр сверхтвердый DANKE Пармезан (срок созр. 6 мес) 40% брусок 180 г полим уп',
            faces: 1,
            images: ['cheeseDankeParmesan6MBrusok180'],
          },
          {
            name: 'Сыр DANKE Пармезан 40% (срок созр 3 мес) 180 г пленка',
            faces: 1,
            faceSpan: 0.9375,
            images: ['cheeseDankeParmesan3M180'],
          },
          {
            name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 6 мес) брусок 180 г термоупак',
            faces: 1,
            images: ['cheeseDankeParmesan6MTermoupak180'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыр Молочный мир Пармезан де Люкс выдержанный 12 месяцев 45% 250 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMolochnyyMirParmesanDeLux12M250'],
          },
          {
            name: 'Сыр Молочный мир Президентский 45% 250 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMolochnyyMirPrezidentskiy250'],
          },
          {
            name: 'Сыр Молочный мир Пармезан де люкс 45% (9мес) 250 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMolochnyyMirParmesanDeLux9M250'],
          },
          {
            name: 'Сыр Молочный мир Гродненская Вежа Gold 45% 250 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMolochnyyMirGrodnenskayaVezhaGold250'],
          },
          {
            name: 'Сыр Молочный мир Кронес с черным трюфелем 45% 250 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMolochnyyMirKronesChernyyTryufel250'],
          },
          {
            name: 'Сыр Молочный мир Кронес с белым трюфелем 45% 250 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMolochnyyMirKronesBelyyTryufel250'],
          },
          {
            name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 9 мес) 180 г бум уп',
            faces: 1,
            faceSpan: 1.5,
            images: ['cheeseDankeParmesan9MBumUp180'],
          },
          {
            name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 6 мес) 180 г бум уп',
            faces: 1,
            faceSpan: 1.5,
            images: ['cheeseDankeParmesan6MBumUp180'],
          },
          {
            name: 'Сыр Молочный мир Городенъ с пажитником 45% 250 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMolochnyyMirGorodenPazhitnik250'],
          },
          {
            name: 'Сыр Молочный мир Городень с клюквой 45% 250 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMolochnyyMirGorodenKlyukva250'],
          },
          {
            name: 'Сыр Молочный мир Городень 45% 250 г бум уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheeseMolochnyyMirGoroden250'],
          },
          {
            name: 'Сыр ТМ"Бабушкина крынка" Беатрис с ароматом грибов 45% фас 200 г полим уп',
            faces: 1,
            faceSpan: 0.8125,
            images: ['cheeseBabushkinaKrynkaBeatrisGriby200'],
          },
          {
            name: 'Сыр ТМ"Бабушкина крынка" Chevre (шевр) с добавлением козьего молока 45% фас 200',
            faces: 1,
            faceSpan: 0.8125,
            images: ['cheeseBabushkinaKrynkaChevre200'],
          },
          {
            name: 'Сыр ТМ"Бабушкина крынка" Пармизано де Люкс 45% фас 200 г полим уп',
            faces: 1,
            faceSpan: 0.8125,
            images: ['cheeseBabushkinaKrynkaParmizanoDeLux200'],
          },
          {
            name: 'Сыр ТМ"Бабушкина крынка" Гравиера с паприкой 45% фас 200 г полим уп',
            faces: 1,
            faceSpan: 0.8125,
            images: ['cheeseBabushkinaKrynkaGraviieraPaprika200'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыры весовые Брест-литовск (Маасдам, Гранд, Тильзиттер)',
            faces: 1,
            faceSpan: 3.75,
            images: ['cheeseWeightedBrestLitovskSavierMezanVyderzhannyy'],
          },
          {
            name: 'Сыры весовые Брест-Литовск (Классический, Сливочный, Полесский, Швейцарский)',
            faces: 1,
            faceSpan: 6.25,
            images: ['cheeseWeightedBrestLitovskSavierMezanVyderzhannyy'],
          },
          {
            name: 'Сыры весовые прочи поставщиков РБ включая местных',
            faces: 1,
            faceSpan: 5.625,
            images: ['cheeseWeightedBrestLitovskSavierMezanVyderzhannyy'],
          },
        ],
      },
    ],
  },
  {
    id: 'cheeseWeighted3',
    title: 'Сыры весовые, стеллаж 3',
    color: '#6d4c41',
    background: '#f2e8e3',
    shelves: [
      {
        products: [
          {
            name: 'Сыр плавленый President Сырная Коллекция 45% 140 г сегмент',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyPresidentSyrnayaKollektsiya140'],
          },
          {
            name: 'Сыр плавленый President Классическая Коллекция 45% 140 г сегмент',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyPresidentKlassicheskayaKollektsiya140'],
          },
          {
            name: 'Сыр плавленый President сливочный 45% 140 г сегмент',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyPresidentSlivochnyy140'],
          },
          {
            name: 'Сыр плавленый CREAMBURG Четыре Сыра 45% сегмент 130 г бум уп',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyCreamburgChetyreSyra130'],
          },
          {
            name: 'Сыр плавленый CREAMBURG Сливочный 35% сегмент 130 г бум уп',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyCreamburgSlivochnyy130'],
          },
          {
            name: 'Сыр плавленый Hochland Ассорти сияние сливочный с ветчиной и грибами 50% сегмент',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyHochlandAssortiSiyanie140'],
          },
          {
            name: 'Сыр плавленый Hochland Ассорти сливочный, бекон,томат и зелень, с ветчиной сегм',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyHochlandAssortiSlivochnyyBekon140'],
          },
          {
            name: 'Сыр плавленый Hochland сливочный 50% сегмент 140 г бум уп',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyHochlandSlivochnyy140'],
          },
          {
            name: 'Сыр плавленый Hochland Ассорти с грибами 50% сегмент 140 г бум уп',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyHochlandAssortiSGribami140'],
          },
          {
            name: 'Сыр плавленый Hochland Ассорти желтое 50% сегмент 140 г бум уп',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyHochlandAssortiZheltoe140'],
          },
          {
            name: 'Сыр плавленый Hochland Ассорти мясное 50% сегмент 140 г бум уп',
            faces: 1,
            faceSpan: 1.375,
            images: ['cheesePlavlenyyHochlandAssortiMyasnoe140'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыр плавленый President Чизбургер 40% ломтевой 150 г в уп',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheesePlavlenyyPresidentChizburger150'],
          },
          {
            name: 'Сыр плавленый President сливочный 40% ломтевой 150 г в уп',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheesePlavlenyyPresidentSlivochnyyLomtevoy150'],
          },
          {
            name: 'Сыр плавленый President Маасдам 40% ломтевой 150 г в уп',
            faces: 1,
            faceSpan: 1.25,
            images: ['cheesePlavlenyyPresidentMaasdam150'],
          },
          {
            name: 'Сыр плавленый CREAMBURG Чеддер 45% 140 г в уп',
            faces: 1,
            faceSpan: 1.3375,
            images: ['cheesePlavlenyyCreamburgChedder140'],
          },
          {
            name: 'Сыр плавленый CREAMBURG Четыре Сыра 45% 140 г в уп',
            faces: 1,
            faceSpan: 1.3375,
            images: ['cheesePlavlenyyCreamburgChetyreSyra140'],
          },
          {
            name: 'Сыр плавленый CREAMBURG Сливочный 45% 140 г в уп',
            faces: 1,
            faceSpan: 1.3375,
            images: ['cheesePlavlenyyCreamburgSlivochnyy140'],
          },
          {
            name: 'Сыр плавленый Hochland СЭНДВИЧ ломтевой 45% 150 г в уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePlavlenyyHochlandSendvich150'],
          },
          {
            name: 'Сыр плавленый Hochland С ВЕТЧИНОЙ ломтевой 45% 150 г в уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePlavlenyyHochlandSVetchinoy150'],
          },
          {
            name: 'Сыр плавленый Hochland ассорти ломтевой 45% 150 г полим уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePlavlenyyHochlandAssortiLomtevoy150'],
          },
          {
            name: 'Сыр плавленый Hochland чизбургер 45% ломтевой 150 г полим уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePlavlenyyHochlandChizburgerLomtevoy150'],
          },
          {
            name: 'Сыр плавленый Витако с ветчиной 45% ломтики 130 г полим уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePlavlenyyVitakoSVetchinoy130'],
          },
          {
            name: 'Сыр плавленый Витако Сливочный 45% ломтики 130 г полим уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePlavlenyyVitakoSlivochnyy130'],
          },
          {
            name: 'Сыр плавленый Витако Burger сливочный 45% 200 г в уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePlavlenyyVitakoBurgerSlivochnyy200'],
          },
          {
            name: 'Сыр плавленый BURGER Чеддер 45% 200 г в уп',
            faces: 1,
            faceSpan: 1.125,
            images: ['cheesePlavlenyyBurgerChedder200'],
          },
        ],
      },
      {
        products: [
          {
            name: 'Сыр вес мягкий творожный Слуцкий СК / Сыр весовой Сулугуни Савушкин продукт',
            faces: 1,
            faceSpan: 1.875,
            height: 2,
            images: ['cheeseVesovoySuluguniSavushkinProdukt'],
          },
          {
            name: 'Сыр полутвердый Bonfesto Сулугуни 40% 200 г пленка / Сыр полутвердый Bonfesto Моцарелла Пицца 40% 250 г полим уп / Сыр полутвердый Bonfesto Моцарелла Пицца 40% 370 г пленка',
            faces: 1,
            faceSpan: 1.25,
            height: 5,
            images: [
              'cheesePolutterdyyBonfestoSuluguni200',
              'cheesePolutterdyyBonfestoMotsarellaPizza250',
              'cheesePolutterdyyBonfestoMotsarellaPizza370',
            ],
          },
          {
            name: 'Сыр Home Cheese Сулугуни 40% фас вес 1 кг / Сыр Home Cheese Моцарелла Голд 40% фас вес 1 кг / Сыр Home Cheese Ламбри классический 45% фас вес 1 кг в уп / Сыр Home Cheese Lombree легкий 30% фас вес 1 кг в уп',
            faces: 1,
            faceSpan: 1.375,
            height: 4,
            images: [
              'cheeseVesovoyHomeCheeseSuluguni1Kg',
              'cheeseVesovoyHomeCheeseMotsarellaGold1Kg',
              'cheeseVesovoyHomeCheeseLambriKlassicheskiy1Kg',
              'cheeseVesovoyHomeCheeseLombreeLegkiy1Kg',
            ],
          },
          {
            name: 'Сыр Landers Сулугуни 40% 400 г в уп / Сыр Landers Моцарелла Голд 40% 400 г в уп',
            faces: 1,
            faceSpan: 1.4375,
            height: 4,
            images: [
              'cheeseVesovoyLandersSuluguni400',
              'cheeseVesovoyLandersMotsarellaGold400',
            ],
          },
          {
            name: 'Сыр Landers Сулугуни 40% 200 г в уп / Сыр Landers Моцарелла Голд 40% 200 г в уп',
            faces: 1,
            faceSpan: 0.8375,
            height: 5,
            images: ['cheeseVesovoyLandersSuluguni200'],
          },
          {
            name: 'Сыр полутвердый Верхний луг Сулугуни 40% 240 г в уп / Сыр мягкий Удачный выбор Адыгейский 45% фас вес 1 кг в уп / Сыр мягкий Верхний луг Рикотта 50% 180 г в уп / Сыр мягкий Верхний луг Адыгейский-легкий 12% 310 г в уп',
            faces: 1,
            faceSpan: 1.25,
            height: 5,
            images: [
              'cheesePolutterdyyVerkhniyLugSuluguni240',
              'cheeseMyagkiyUdachnyyVyborAdygeyskiy1Kg',
              'cheeseMyagkiyVerkhniyLugRikotta180',
              'cheeseMyagkiyVerkhniyLugAdygeyskiyLegkiy310',
            ],
          },
          {
            name: 'Сыр мягкий Galbani РИКОТТА 34% 230 г пл ст / Сыр Galbani Страчателла 52% 250 г пл ст / Сыр Galbani Буррата 50% 200 г пл ст / Сыр Galbani Буррата Мини 50% 125 г пл ст',
            faces: 1,
            faceSpan: 1.3625,
            height: 4,
            images: [
              'cheeseMyagkiyGalbaniRikotta230',
              'cheeseGalbaniStrachatella250',
              'cheeseGalbaniBurrata200',
              'cheeseGalbaniBurrataMini125',
            ],
          },
          {
            name: 'Сыр Умалат Сулугуни 45% 120 г полим уп / Сыр UNAGRANDE Моцарелла протеиновый без лактозы 35% 120 г полим уп / Сыр Бонджорно Моцарелла 45% 120 г полим уп',
            faces: 1,
            faceSpan: 1.6,
            height: 3,
            images: [
              'cheeseUmalatSuluguni120',
              'cheeseUnagrandeMotsarellaProteinovyyBezLaktozy120',
              'cheeseBondjornoMotsarella120',
            ],
          },
          {
            name: 'Сыр плавленый Аланталь №62 шоколадный 40% батончик 140 г бум уп / Сыр плавленый Аланталь №60 сливочный 40% батончик 140 г бум уп / Сыр плавленый Аланталь №65 копченый 40% батончик 140 г полим уп',
            faces: 1,
            faceSpan: 0.875,
            height: 3,
            images: [
              'cheesePlavlenyyAlantal62Shokoladnyy140',
              'cheesePlavlenyyAlantal60Slivochnyy140',
              'cheesePlavlenyyAlantal65Kopchenyy140',
            ],
          },
          {
            name: 'Сыр сухой Поставы городок Сырные шарики Cheese balls с копченой паприкой солен 43% / Сыр сухой Поставы городок Сырные шарики Cheese balls со вкусом тай-чили солен 43% / Сыр сухой Поставы городок Сырные шарики Cheese balls со вкусом креветки на гриле / Сыр сухой Поставы городок Сырные шарики Cheese balls с луком репчатым солен 43%',
            faces: 1,
            faceSpan: 1.75,
            height: 4,
            images: [
              'cheeseSukhoyPostavyGorodokCheeseBallsKopchenayaPaprika',
              'cheeseSukhoyPostavyGorodokCheeseBallsLukRepchatyy',
            ],
          },
          {
            name: 'Сыр сухой Поставы городок Сырные шарики Cheese balls с чесноком солен 43% 75 г / Сыр сухой Поставы городок Сырные шарики Cheese balls с ароматом копчения 75 г па / Сыр сухой Поставы городок Сырные шарики Cheese balls солен 75 г пакет',
            faces: 1,
            faceSpan: 1.75,
            height: 3,
            images: ['cheeseSukhoyPostavyGorodokCheeseBallsChesnok'],
          },
        ],
      },
    ],
  },
]

export function groupStyle(group: Group): CSSProperties {
  return {
    '--group-color': group.color,
    '--group-bg': group.background,
  } as CSSProperties
}
