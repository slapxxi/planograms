export type ProductImageKey =
  | 'ehrmann'
  | 'alpengurt'
  | 'molochnyyMir'
  | 'svezhiyeNovosti'
  | 'brestLitovsk'
  | 'smetanaBrestLitovsk380'
  | 'smetanaBrestLitovsk180'
  | 'smetanaMinskayaMarka180'
  | 'smetanaSvezhiyeNovosti380'
  | 'smetanaSvezhiyeNovosti180'
  | 'smetanaZdravushka180'
  | 'smetanaMolochnyyMir200'
  | 'smetanaVPlenkeRazlichnoyZhirkosti'
  | 'margarinySpredyAssorte'
  | 'masloToplenoe'
  | 'kremNaRastitelnykhMaslakhDeOlio'
  | 'masloSlivochnoe1'
  | 'masloSlivochnoe2'
  | 'masloSlivochnoeSavushkin'
  | 'yogurtPitievoySavushkinLegkiyAss415'
  | 'yogurtPitievoySavushkinAss415'
  | 'yogurtPitievoyOptimalAss415'
  | 'yogurtPitievoyOptimalBezSakhara415'
  | 'yogurtPitievoyBabushkinaKrinkaBezSakhara15430'
  | 'yogurtBabushkinaKrinkaZemlyanikaBezDobavleniyaSakhara15430'
  | 'bioyogurtPitievoyParmalatBezlaktoznyyAss290'
  | 'yogurtPitievoyMozhnoBezlaktoznyyAss430'
  | 'bioyogurtPitievoyAktibioBezSakhara18Ass260'
  | 'yogurtYoguruProbiotik15PetBut320'
  | 'yogurtPitievoyDiaVita15280'
  | 'kokteylYoMilkPtotein15200'
  | 'kokteylMolochnyyFitElitObezzhirennyyProteynovyy500'
  | 'bioSkyrExponenta3v1500'
  | 'kefirExponenta450'
  | 'yogurtBifido15Yoguru125'
  | 'yogurtParmalatComfortBezlaktoznyy35BezZmzh130'
  | 'bioyogurtAktibioBezSakhara3130'
  | 'yogurtGreekMolochnyyMir18140'
  | 'yogurtGreekEpicaNatural25130'
  | 'kokteylMolochyyTopPauerProtein1450'
  | 'smetanaAsablivayaA212330'
  | 'bioyogurtAsablivyA236330'
  | 'yogurtGreek2Rogachev140Stakan'
  | 'yogurtGreekEcoGreco'
  | 'yogurtYoguruBifidobakterii15310'
  | 'yogurtYoguruGreekBezSakhara15180'
  | 'yogurtMolochnyyMirBelorusskiy2150'
  | 'yogurtGreekTeosNatural2250'
  | 'yogurtGustoyTeosGreek2140'
  | 'kefirExponentaNormPro500'
  | 'milkAsablivayeA2Pasterizovannoe36075'
  | 'kefirAsablivyA236075'
  | 'milkMozhnoBezlaktoznoePasterizovannoe32093'
  | 'kefirMozhnoBezlaktoznyy32093'
  | 'kefirnyyProduktBioFit25095'
  | 'kefirnyyProduktBioFit25048'
  | 'smetanaBezlaktoznayaMolochnyeGorki20300'
  | 'smetana1MMolochnyyBezlaktoznaya20380'
  | 'syrTverdyyActiveLifeBezlaktoznyy45200'
  | 'syrSverkhtverdyyDankeParmesan180'
  | 'syrDankeParmesan180'
  | 'exponentaFitnessCheeseBezLaktozy'
  | 'napitokKisloMolochyyExponenta250'
  | 'milkMozhnoBezlaktoznoeSterilizovannoe321'
  | 'milkSterilizovannyyMolochnyyMirBezlaktoznyy321'
  | 'napitokMolochnyyParmalatProteinBezlaktoznyy181'
  | 'milkParmalatProteinBezlaktoznoe1805'
  | 'slivkiRogachevPitievyeBezlaktoznye1102'
  | 'syrokTvorozhnyyActiveProtein580'
  | 'syrokGlazirBabushkinaKrynkaChernikaBezSakhara1845'
  | 'syrokGlazirBabushkinaKrynkaKakaoBezSakhara1845'
  | 'syrokGlazirovannyyMinskayaMarkaBezSakhara45'
  | 'yogurtExponentaGreekObezzhirennyyBezSakhara150'
  | 'exponentaHighPro160'
  | 'milkSgushchennoeBezlaktoznoeRogachev380'
  | 'masloSladkoslivochBezlaktoznoe1MMolochnyy825'
  | 'masloSladkoslivochnoeNesolenoeA2'
  | 'yogurtMolochnyyMirGreek2BezZmzh280'
  | 'yogurtGreekMolochnyyMir2500'
  | 'tvorogBezlaktoznyyActiveLife5MolochnyyMir220'
  | 'tvorogBezlaktoznyeMolochnyeGorki5180'
  | 'tvorogZernennyyYasBelousVyaskovyObezzhirennyy200'
  | 'tvorogA2MassovayaDolyaZhira7'
  | 'exponentaTvorozhnaya'
  | 'yogurtnayaGruppaDanonAss'
  | 'bioyogurtYogurtA2AsablivyAss330'
  | 'napitokMolochnyyMirYogofitAss420'
  | 'napitokYogurtnyyMolochnyyMirUznayMirAss420'
  | 'yogurtZdravushkaGrecheskiyAss430'
  | 'yogurtPitievoyYoguruProbiotikAss320'
  | 'yogurtYoguruAss500'
  | 'yogurtSavushkinAss120'
  | 'yogurtTeosGrecheskiyAss250'
  | 'yogurtApetiAss105'
  | 'yogurtEpicaCrispyAss140'
  | 'yogurtMolochnyyMirBeloruskiyAss150350'
  | 'yogurtYoguruAss310'
  | 'yogurtYoguruAss125'
  | 'pastaTvorozhnayaSavushkinAss100120'
  | 'yogurtTeosGrecheskiyAss140'
  | 'yogurtSuperkidAss103'
  | 'yogurtBellaktSweetHeartAss150'
  | 'desertTvorozhnyyGrandDuetAss135'
  | 'yogurtMolochnyyMirYogoFruitAss150'
  | 'yogurtYogoBubbleAss120'
  | 'yogurtBabushkinaKrinkaCreamyAss230'
  | 'yogurtBabushkinaKrinkaDetoksAss230'
  | 'yogurtEcoGrecoGrecheskiyAss230310'
  | 'tvorogMyagkiySavushkinNezhnyy5125'
  | 'tvorogMyagkiySavushkinNezhnyyObezhir125'
  | 'tvorogMyagkiyMinskayaMarka4150'
  | 'tvorogZernenyMinskayaMarka5140'
  | 'tvorogZernenyYasBelousVyaskovy3200'
  | 'tvorogZernenySavushkin5200'
  | 'tvorogZernenySavushkin5130'
  | 'tvorogZernenySavushkinSNapolnitelem130'
  | 'syrokGlazirTopShokolad40'
  | 'syrokGlazirTopKlubnika40'
  | 'syrokGlazirTopMalinaVBeloyGlazuri40'
  | 'syrokGlazirTopChernikaVBeloyGlazuri40'
  | 'syrokTopKh2KaramelSPechenyem45'
  | 'syrokTopKh2SolenayaKaramel45'
  | 'syrokTopKh2Kokos45'
  | 'syrokGlazirMiShu50Folga'
  | 'syrokGlazirMiShuSKakao50Folga'
  | 'syrkiGlazirBabushkinaKrinkaVeselyeVnuchataAss4045'
  | 'syrkiGlazirYasBelousKletskaKrinachkaAss45'
  | 'syrokGlazirMolochnyyMirAss40'
  | 'pirozhnoeBellaktAss75100'
  | 'pirozhnoeSTvorogomSVafleyBellakt50'
  | 'tortBellakt200'
  | 'kremaTvorozhnyeBellaktAss200'
  | 'desertTvorozhnyyBellaktAss120'
  | 'kremaTvorozhnyeVenskiyZavtrakAss150'
  | 'desertyTvorozhnyeVenskiyZavtrakAss150'
  | 'desertTvorozhnyyVenskiyZavtrakVzbitAss125'
  | 'pudingMinskayaMarkaAss160'
  | 'syrokGlazirMoyaAlenka40'
  | 'syrokGlazirLyubimayaKorovka40'
  | 'syrokGlazirKokosMindal40'
  | 'syrokGlazirSavushkinYubileynyy40'
  | 'syrokGlazirChizkeik40'
  | 'syrokGlazirMuraveynik40'
  | 'syrokGlazirBrestLitovskKremBryule45'
  | 'syrokBrestLitovskVanilKakao45'
  | 'syrokGlazirPlyushVanilKaramelnoyGlazuri45'
  | 'syrokGlazirPlyushVanilnyy45'
  | 'syrokGlazirPlyushKakao45'
  | 'syrokiGlazirovannyeAss1'
  | 'syrokBelorusskiyVanilin'
  | 'syrokMulazTvorozhnyyDesertKaramel'
  | 'desertyTvorozhnye1MMolochnyyAss4550'
  | 'syrokiGlazirTimosha60'
  | 'syrokiGlazirTvorozhkino60'
  | 'pirozhnoeBiskvitKinderPingviMolochnyyLomtikFolga'
  | 'produktTvorozhnyyDlyaZapekaniyaSladkiy1kgBellakt'
  | 'tvorogMyagkiySlavyanskieTraditsii400'
  | 'desertShokoladnayaKolbasaPlenka300'
  | 'desertVizaviAss300'
  | 'produktTvorozhnyyMinskayaMarkaSnezhekSMakom400'
  | 'produktTvorozhnyyMolochnyeGorkiTropicheskiyMiks180'
  | 'massaTvorSnovAss250'
  | 'massaTvorBellaktAss180TselUp'
  | 'desertTvorozhnyyLyakhovichokLakomkaAss100200'
  | 'desertKartoshkaFlowPack'
  | 'syrokTvorBellaktSladkiyAss100Vanilin'
  | 'syrokTvorBellaktSladkiyAss100Mango'
  | 'syrkiTvorMolochnayaStranaLyubimyyAss100'
  | 'syrkiTvorozhnyeSavushkinAss100FlowPack1'
  | 'syrkiTvorozhnyeSavushkinAss100FlowPack2'
  | 'yogurtBellaktAss400Plenka'
  | 'pastaDesertnayaBellaktChocoLocoAss250'
  | 'zheleIzTvorozhnoySyvorotkiBellaktAss150'
  | 'venskiyZavtrak140PlSt'
  | 'yoguruAss150PlSt'
  | 'zheleSoVkusomAss150PlStGMSPro'
  | 'kremaSTvorogomBuonissimoAss140180250'
  | 'pudingMolochnyyGrandDesertAss200230'
  | 'produktYogurtnyyFruttisVkusnyyPereryv175'
  | 'produktYogurtnyyFruttisAss180PlSt'
  | 'produktYogurtnyyFruttisSlivochnoeLakomstvo5SuperEkstra8Ass115'
  | 'pudingErmannErmigurtAss100PlSt'
  | 'pudingErmannNezhnyyAss100PlSt'
  | 'pudingMolochnyyChudoAss125PlSt'
  | 'yogurtPitievoySavushkinLegkiyAss900PBut'
  | 'yogurtPitievoySavushkinAss900But'
  | 'yogurtPitievoyTMSvezhieNovostiAss800'
  | 'molochnyyMirYogofit950But'
  | 'smetanaMolochnyeGorki300'
  | 'smetanaLyakhovichok350'
  | 'smetanaYasBelous350'
  | 'smetanaSlavyanskieTraditsii1MMolchnyMinskaya380'
  | 'lyakhovichok'
  | 'tvorogLyakhovichokRassypchatyy5700g'
  | 'tvorogLyakhovichokRassypchatyy5350g'
  | 'tvorogLyakhovichokRassypchatyy2350g'
  | 'tvorogLyakhovichok2200'
  | 'tvorogLyakhovichok5200'
  | 'tvorogLyakhovichok9200'
  | 'tvorogLyakhovichok15200'
  | 'tvorogKletskayaKrynachkaKlassicheskiyObezhir400'
  | 'tvorogKletskayaKrynachkaKlassicheskiy9400'
  | 'tvorogYasBelousKlassicheskiy5400'
  | 'tvorogYasBelousKlassicheskiy5700'
  | 'tvorogSavushkinRassypchatyy5500'
  | 'tvorogSavushkinRassypchat5700'
  | 'tvorogMolochnyeGorkiBezlaktoz5350'
  | 'tvorogMolochnyeGorki5180'
  | 'tvorog1MBezlaktoz5350'
  | 'tvorogBellakt5280'
  | 'tvorogBellakt5180'
  | 'tvorogBellakt9180'
  | 'tvorogUdachnyyVybor361kg'
  | 'tvorogSlavyanskieTraditsii59335'
  | 'tvorogSlavyanskieTraditsii59355'
  | 'tvorogSlavyanskieTraditsii9375'
  | 'tvorogOstromechevskieProstoryDomashniy91kg'
  | 'tvorogBrestLitovsk5300'
  | 'tvorogBrestLitovsk9300'
  | 'tvorogSavushkin1300'
  | 'tvorogSavushkin2180'
  | 'tvorogSavushkin5180'
  | 'tvorogSavushkin9180'
  | 'tvorogSavushkin5180Klinok'
  | 'tvorogSavushkin9180Klinok'
  | 'tvorogSavushkin5300'
  | 'tvorogSvezhiyeNovosti7220'
  | 'tvorogSavushkin9300'
  | 'tvorogSnov12250'
  | 'tvorogYasBelous4Flow200'
  | 'tvorogZdravushka59Flow200'
  | 'tvorogComplimilk6200'
  | 'tvorogMinskayaMarkaTraditsionny2180'
  | 'tvorogMinskayaMarkaTraditsionny5180'
  | 'tvorogMinskayaMarkaTraditsionny9180'
  | 'tvorogBabushkinaKrinka1200'
  | 'tvorogBabushkinaKrinka5200'
  | 'tvorogBabushkinaKrinka7200'
  | 'tvorogBabushkinaKrinka10200'
  | 'tvorogCreamNuvo95200'
  | 'tvorogCreamNuvo95380'
  | 'tvorogMolochnayaStranaDomashniyZerneny4400'
  | 'tvorogMolochnayaStranaDomashniyZerneny4500'
  | 'tvorogSlavyanskieTraditsiiRassypchat2'
  | 'tvorogSlavyanskieTraditsiiRassypchat5'
  | 'tvorogMinskayaMarkaRassypchat9350'
  | 'tvorogMinskayaMarkaRassypchat5350'
  | 'tvorogSavushkinRassypchat5350'
  | 'tvorogSavushkinRassypchat9350'
  | 'milkLyakhovichok1l'
  | 'milkSnovskoe1l'
  | 'milkMinskayaMarka1l'
  | 'milkMolochnyyMir095'
  | 'milkBabushkinaKrynka09'
  | 'milkBabushkinaKrynka1lTpak'
  | 'wheyBabushkinaKrynkaComplimilk1l'
  | 'wheyTopFreshJuice500'
  | 'wheySavushkinSvezhest850'
  | 'milkMolochnyyMir1lTba'
  | 'milkMinskayaMarka15l'
  | 'minskayaMarkaMilk15'
  | 'slavyanskieTraditsiiMilk15'
  | 'milkMozhno093'
  | 'milkZdravushkaBaked093'
  | 'milkBellakt19'
  | 'milkMolochnyyMir145'
  | 'plantoBarista1lTba'
  | 'nemoloko1lTba'
  | 'milkBellakt400'
  | 'udachnyyVyborCream400'
  | 'milkFilmAssorted'
  | 'kefirFilmAssorted'
  | 'kefirLesnyeYagody25'
  | 'kefirBellaktGrandAiran220'
  | 'kefirBellakt900'
  | 'kefirMolochnyeGorkiTairan220'
  | 'kefirSavushkin415'
  | 'kefirSavushkin950'
  | 'kefirSavushkinCocoa750'
  | 'ryazhenkaSavushkin415'
  | 'ryazhenkaSavushkin950'
  | 'ryazhenkaZakvaskaAgrokombinatSnov500'
  | 'kefirProstokvashaSlavyanskie380'
  | 'kefirRyazhenkaSlavyanskie380'
  | 'kefirRyazhenkaMinskaya500'
  | 'kefirRogachevProtein210'
  | 'kefirExponenta'
  | 'kefirExponentaNormPro250'
  | 'kefirExponentaExpotonik500'
  | 'kefirSlavyanskieTraditsii900'
  | 'kefirMinskayaMarka900'
  | 'kefirMinskayaMarka05Tpak'
  | 'kefirBioFit480'
  | 'kefirBioFit930'
  | 'kefirSvezhiyeNovosti900'
  | 'kefirBabushkinaKrynka900'
  | 'kefirTeosPro'
  | 'kefirTeosPro250'
  | 'kefirTopPower'
  | 'kefirMilkCocktailTop330450'
  | 'kefirBionapitokAktivl500'
  | 'kefirZdravushkaBio930'
  | 'kefirMozhno930'
  | 'kefirMolochnyyMirBifitat500'
  | 'kefirMolochnyyMirDarAyran500'
  | 'rogachev'
  | 'rogachev200'
  | 'minskayaMarka'
  | 'minskayaMarka200'
  | 'minskayaMarkaKrem33'
  | 'prostokvashino'
  | 'bellakt'
  | 'bellaktWhippingCream33'
  | 'sgushchennoeRogachev'
  | 'sgushchennoeGlubokoe'
  | 'sgushchennoeGlubokoe85'
  | 'sgushchennoeRogachev85'
  | 'sgushchennoeLakomka'
  | 'sgushchennoeEgorka'
  | 'sgushchennoeKakaoRogachev'
  | 'sgushchennoeKakaoGlubokoe'
  | 'sgushchennoeGlubokoe5'
  | 'sgushchennoeGlubokoeStavney'
  | 'sgushchennoeGlubokoeFructose'
  | 'milkConcentratedGlubokoe86'
  | 'creamCondensedGlubokoe'
  | 'creamCondensedRogachev'
  | 'minskayaMarkaMilk500'
  | 'minskayaMarkaMilk09'
  | 'slavyanskieTraditsiiMilk09'
  | 'milkBakedSlavyanskieTraditsii500'
  | 'milkBakedMolochnyyMir500'
  | 'milkDepi250'
  | 'milkBabushkinaKrynka200'
  | 'milkRogachev200ml'
  | 'milkBellakt200ml'
  | 'milkBellakt900mlBottle'
  | 'milkGoatBellakt200ml'
  | 'molochnyyMirAssorti280'
  | 'chudoKokteylMol200'
  | 'chudoKokteylMol960'
  | 'milkSavushkin1lTBrik'
  | 'milkSavushkin1lBottle'
  | 'milkZdravushka093'
  | 'milkOstromechevskieProstory1l'
  | 'milkPostavyGorodok1l'
  | 'milkYasBelous1lTba'
  | 'milkMozhno1lTba'
  | 'kashaMolochnayaBellakt3PlSt150g'
  | 'kashaMolochnayaBellaktAss207gTPak'
  | 'kashaFrutonyaAss200mlTPak'
  | 'kashaAgushaAssDP190200mlTba'
  | 'kefirAssortedTba1'
  | 'kefirAssortedTba2'
  | 'kokteylMolochnyyRastishkaAss2DP210gTPak'
  | 'kokteylMolochnyyAss210gTba1'
  | 'kokteylMolochnyyAss210gTba2'
  | 'kokteylMolochnyyFrutonyaAss200mlTPak'
  | 'produktKmAktimunoKidsAss95gPBut'
  | 'bifidoproduktBifidinAss200gPlSt'
  | 'produktKmBellaktBiolaktAssDP210g'
  | 'yogurtPitevoyRastishka90190gPBut'
  | 'yogurtBellaktAssDP210gTba'
  | 'yogurtTvorozhkiBellaktDlyaDeteyPlSt100g'
  | 'tvorogRogachevOt6MesyatsevDo3Let100g'
  | 'yogurtRastishkaAss70gPlSt'
  | 'yogurtRastishkaAss115116gPlSt'
  | 'desertFrutonyaFrutoKidsAss90g'
  | 'pureFixikiMashaMedved85gDoyPak'
  | 'yogurtBabushkinaKrinkaAssDP300gPBut'
  | 'cheeseBelovezhskieChaynayaRozaMalinaProsekko200'
  | 'cheeseYasBelousTilzitsky200'
  | 'cheeseYasBelousBelorusskoeZoloto200'
  | 'cheeseYasBelousRossiyskiyMolodoy200'
  | 'cheeseKantaliYasBelous200'
  | 'cheeseDankeKostromskoyTraditsionnyy180'
  | 'cheeseDankeGercogPazhitnik180'
  | 'cheeseExponentaFitnesKunzhutLen165'
  | 'cheeseExponentaFitnesPaprikaMorkov165'
  | 'cheeseMolochnyyMirActiveLifeBezlaktoznyy200'
  | 'cheeseMolochnyyMirSlivochnyy200'
  | 'cheeseMolochnyyMirSmetankovyy200'
  | 'cheeseMolochnyyMirLegkiy200'
  | 'cheeseMolochnyyMirRossiyskiyOsobyy200'
  | 'cheeseMolochnyyMirTilziter200'
  | 'cheeseMolochnyyMirGollandskiyPremium200'
  | 'cheeseBabushkinaKrinkaSlavyanskiy180'
  | 'cheeseBabushkinaKrinkaBelorusskoeZoloto180'
  | 'cheesePresidentLeGrenierExtraFondant200'
  | 'cheeseBabushkinaKrinkaMoguchiyLev180'
  | 'cheeseAlgerdGaudaGrand250'
  | 'cheeseAlgerdMonarh250'
  | 'cheeseYanSyrodelAlgerdAsyago250'
  | 'cheeseAlgerdParmezanKlassicheskiy250'
  | 'cheeseSlavyanskieTraditsiiSlivochnyy200'
  | 'cheeseSlavyanskieTraditsiiTilziter200'
  | 'cheeseMinskayaMarkaGauda200'
  | 'cheeseMinskayaMarkaRossiyskiyElit200'
  | 'cheeseTvorozhnyySvezaSlivochnyySlicenarez150'
  | 'cheeseTvorozhnyySvezaProvansTravySlicenarez150'
  | 'cheesePlavlenyyBrestLitovskKopchenyy150'
  | 'cheesePolutverdyyBrestLitovskSlivochnyy130'
  | 'cheesePolutverdyyBrestLitovskKlassicheskiy130'
  | 'cheesePolutverdyyBrestLitovskLegkiy130'
  | 'cheesePolutverdyyBrestLitovskMaasdam130'
  | 'cheesePolutverdyyBrestLitovskShveytsarskiy130'
  | 'cheesePolutverdyyBrestLitovskGollandskiy130'
  | 'cheesePolutverdyyBrestLitovskRossiyskiy130'
  | 'cheesePolutverdyyBrestLitovskFinskiy130'
  | 'cheeseMolochnyyMirGollandskiyPremiumSlicer150'
  | 'cheeseMolochnyyMirRossiyskiyOsobyySlicenarez150'
  | 'cheeseMolochnyyMirSmetankovyySlicenarez150'
  | 'cheesePostavyGorodovSlivochnyy150'
  | 'cheesePostavyGorodovParmezanGrand150'
  | 'cheeseAlgerdParmezanKlassicheskiySlicenarez140'
  | 'cheeseTvorozhnyySvezaSlivochnyy350'
  | 'cheeseTvorozhnyySvezaSlivochnyy150'
  | 'cheeseTvorozhnyySvezaLegkiy150'
  | 'cheeseTvorozhnyySvezaSZelenyu150'
  | 'cheeseTvorozhnyySvezaSAvokado150'
  | 'cheeseTvorozhnyySvezaTryufel150'
  | 'cheesePolutverdyyBrestLitovskKlassicheskiy500'
  | 'cheesePolutverdyyBrestLitovskKlassicheskiyBrusok200'
  | 'cheesePolutverdyyBrestLitovskLegkiyBrusok200'
  | 'cheesePolutverdyyBrestLitovskMaasdamBrusok200'
  | 'cheesePolutverdyyBrestLitovskShveytsarskiy200'
  | 'cheesePolutverdyyBrestLitovskSAromatomToplenogoMolokaBrusok200'
  | 'cheesePolutverdyyBrestLitovskRossiyskiyBrusok200'
  | 'cheeseTvorozhnyyBrestLitovskMaasdamVyderzh6MesBrusok200'
  | 'cheeseTvorozhnyyBrestLitovskVyderzhannyyEkstra130'
  | 'cheeseTvorozhnyyBrestLitovskSaver130'
  | 'cheeseTvorozhnyyBrestLitovskVyderzhannyy12MesTertyy50'
  | 'cheeseTvorozhnyyBrestLitovskEkstraVyderzhannyyTertyy300'
  | 'cheesePostavyGorodokBelorusskoeZoloto180'
  | 'cheesePostavyGorodokParmezanGrand180'
  | 'cheesePostavyGorodokSmetankovyy180'
  | 'cheesePostavyGorodokCheddarRed180'
  | 'cheeseTvorozhnyyBrestLitovskMaasdamVyderzh6Mes130'
  | 'cheeseTvorozhnyySvezaVozdushnyySlivochnyy150'
  | 'cheeseTvorozhnyySvezaVozdushnyySZelenyu150'
  | 'cheeseTvorozhnyySvezaVozdushnyySAvokado150'
  | 'cheeseTvorozhnyySvezaVozdushnyySPaprikoy150'
  | 'cheeseTvorozhnyySvezaVozdushnyySLososem120'
  | 'cheeseTvorozhnyySvezaVozdushnyySKrevetkoy120'
  | 'cheeseTvorozhnyySvezaSlivochnyy200'
  | 'cheeseTvorozhnyySvezaSProvanskimiTravami200'
  | 'cheeseTvorozhnyySvezaSlivochnyy100'
  | 'cheesePolutverdyyBrestLitovskSlivochnyy500'
  | 'cheesePolutverdyyBrestLitovskCheddarBrusok200'
  | 'cheesePolutverdyyBrestLitovskGauda200'
  | 'cheesePolutverdyyBrestLitovskFinskiyBrusok200'
  | 'cheesePolutverdyyBrestLitovskMonastyrskiyBrusok200'
  | 'cheesePolutverdyyBrestLitovskPoshekhonskiyBrusok200'
  | 'cheesePolutverdyyBrestLitovskGollandskiyBrusok200'
  | 'cheesePolutverdyyBrestLitovskKlassicheskiyTertyy200'
  | 'cheesePolutverdyyBrestLitovskTraditsionnyyTertyy200'
  | 'cheesePolutverdyyBrestLitovskMaasdamTertyy200'
  | 'cheeseYanSyrodelParmezanKlassicheskiyTertyy180'
  | 'cheesePolutverdyyBrestLitovskSlivochnyyNarezBrusok200'
  | 'cheeseMyagkiySvezaFetaNezhnaya250'
  | 'cheeseMyagkiySvezaBrynzaNezhnaya250'
  | 'cheesePolutverdyySvezaSuluguni350'
  | 'cheesePolutverdyySvezaMotsarellaDlyaPitstsy350'
  | 'cheesePolutverdyySvezaSuluguni200'
  | 'cheesePolutverdyySvezaMotsarellaDlyaPitstsy200'
  | 'cheesePlavlenyyLaskovoeLetoSlivochnyy350'
  | 'cheesePlavlenyyLaskovoeLetoSlivochnyyVkusVetchiny350'
  | 'cheesePlavlenyyLaskovoeLetoSlivochnyy170'
  | 'cheesePlavlenyyLaskovoeLetoVkusSyraKopchenogoMinchanka170'
  | 'cheesePlavlenyyLaskovoeLetoVkusVetchina170'
  | 'cheesePlavlenyyLaskovoeLetoMinchanka170'
  | 'cheesePlavlenyyLaskovoeLetoVkusShokoladSladkiy170'
  | 'cheesePlavlenyyLaskovoeLetoVkusMaasdam170'
  | 'cheesePlavlenyyLaskovoeLetoSlivochnyyVkusCheddar170'
  | 'cheesePlavlenyyLaskovoeLetoOrbita90'
  | 'cheesePlavlenyyLaskovoeLetoShokoladnyySladkiy90'
  | 'cheesePlavlenyyLaskovoeLetoDruzhba90'
  | 'cheesePlavlenyyLaskovoeLetoSlivochnyy90'
  | 'cheesePlavlenyyLaskovoeLetoSVetchinoy90'
  | 'cheesePlavlenyyKobrinskieSyryKobrinskiy80'
  | 'cheesePlavlenyyKobrinskieSyryLyubitelskiy80'
  | 'cheesePlavlenyy1MOrshanskiy80'
  | 'cheesePlavlenyy1MLyubitelskiy80'
  | 'cheesePlavlenyy1MDruzhba80'
  | 'cheesePlavlenyy1MKislomolochnyy80'
  | 'cheesePlavlenyyHochlandChizburger200'
  | 'cheesePlavlenyyHochlandGribySLukom230'
  | 'cheesePlavlenyyHochlandIndeykaSProvanskimiTravami230'
  | 'cheeseTvorozhnyyBonfestoKremChizKrevetkiIZelen140'
  | 'cheeseTvorozhnyyBonfestoKremChizSlivochnyy140'
  | 'cheeseTvorozhnyyBonfestoKremChizBalanceOvoshchiGril65'
  | 'cheeseTvorozhnyyBonfestoKremChizBalancePestoIBazilik140'
  | 'cheeseTvorozhnyyBonfestoKremChizSTrufelem140'
  | 'cheeseTvorozhnyyBonfestoKremChizVozdushnyyLosos125'
  | 'cheeseTvorozhnyyBonfestoKremChizVozdushnyyPestoIBazilik125'
  | 'cheeseTvorozhnyyUmalatRibliSAdzhikoy130'
  | 'cheeseMyagkiyTvorozhnyyUmalatRibliSKhrenomIChesnokom130'
  | 'cheeseTvorozhnyyUmalatRibliSTravami130'
  | 'cheeseTvorozhnyyUmalatRibliSoSlavnoySochyu130'
  | 'cheeseTvorozhnyyViolettaSZelenyu140'
  | 'cheeseTvorozhnyyViolettaSKrevetkami140'
  | 'cheeseTvorozhnyyViolettaShokoladnyy140'
  | 'cheeseTvorozhnyyViolettaSlivochnyy140'
  | 'cheeseMyagkiyBonfestoRikotta250'
  | 'cheeseMyagkiyBonfestoRikottaBalance220'
  | 'cheeseMyagkiyBonfestoRikottaLimon125'
  | 'cheeseMyagkiyBonfestoRikottaMalina125'
  | 'cheeseMyagkiyBonfestoRikottaSolenaKaramel125'
  | 'cheeseMyagkiyBonfestoRikottaPersik125'
  | 'cheesePolutverdyySvezaMotsarellaTertyy200'
  | 'cheeseMyagkiySvezaMotsarellaMyagkiy150'
  | 'cheeseMyagkiySvezaMotsarellaMini100'
  | 'cheeseMyagkiySvezaMotsarella100'
  | 'cheeseBonfestoMotsarella12Sharikov100'
  | 'cheeseGalbaniMotsarella125'
  | 'cheeseMyagkiyBonfestoBalanceMotsarellaMaxi100'
  | 'cheeseMyagkiyBonfestoBalanceMotsarellaMini100'
  | 'cheesePolutverdyyVerhniyLugMotsarellaDlyaPitstsyNarez200'
  | 'cheeseKolbasnyyLaskovoeLetoMinchankaKopchPlavlen1Kg'
  | 'cheeseKolbasnyyLaskovoeLetoMinchankaKopchenyyPlavlen300'
  | 'produktPlavlenyyHutorskoyKopch300'
  | 'cheeseSlivochnyyPrettoMyagkiy200'
  | 'cheeseMyagkiyUnagrandeKremChizSlivochnyyBezLaktozy140'
  | 'cheeseMyagkiyUnagrandeMaskarponeBezLaktozy250'
  | 'cheeseMyagkiySantabeneMaskarpone250'
  | 'cheeseMyagkiyBonfestoMaskarpone500'
  | 'cheeseMyagkiyBonfestoMaskarpone250'
  | 'cheeseTvorozhnyyBonfestoKremChizSlivochnyy400'
  | 'cheeseTvorozhnyyBonfestoKremChizEkstrazhirnyy400'
  | 'cheeseTvorozhnyyCreamNuvoProfession200'
  | 'cheeseTvorozhnyyCreamNuvoProfession380'
  | 'cheesePlavlenyyHochlandFetaksa200'
  | 'cheeseMyagkiyAristeyFetu250'
  | 'cheeseRassolnyyAristeyBrynza250'
  | 'cheesePlavlenyyYanSyrodelPhiladelphiaClassic180'
  | 'cheeseMyagkiyChefWorks10Percent800'
  | 'cheeseTvorozhnyySavushkinNogesaSlivochnyy1Kg'
  | 'cheeseMyagkiyChefWorks40Percent800'
  | 'cheesePolutverdyyVerhniyLugMotsarellaChiledzhiniKopchenyy145'
  | 'cheesePolutverdyyBonfestoProvolettaKopchenyy120'
  | 'produktBelkovoZhirovoyMolodoBalanceKosichkaKopchenaya235'
  | 'cheeseKopchenyyBrovarskiySyrChechil43'
  | 'cheeseKopchenyyBrovarskiyKosichkaSyrnaya43'
  | 'cheeseRassolnyyBrovarskiySyrChechil45'
  | 'cheeseMolochnoeUtroKosaKopchenyy95'
  | 'cheeseRassolnyySyragorKosichkaSyrnayaKopch43'
  | 'cheeseSochinskiyKosichkaKopchenyy100'
  | 'produktPlavlenyyHutorskoyDzhiliKopch100'
  | 'produktPlavlenyyHutorskoyDzhiliKopchSZelenyuIChesnokom100'
  | 'produktPlavlenyyHutorskoyDzhiliKopchSVyalenymiTomatami100'
  | 'cheeseOckapKPivuKopch50'
  | 'cheesePolutverdyyDzhiliGlubokskiyKPivuKopch100'
  | 'cheeseMyagkiySupremeSBelPlus125'
  | 'cheeseMyagkiyMonbriSlivochnyyBelPles125'
  | 'cheeseMyagkiyMonbriPazhitnikBelPles125'
  | 'cheeseMyagkiyGrandPlaisirCamembertBelPles125'
  | 'cheeseMyagkiyGrandPlaisirBrieBelPles125'
  | 'cheeseMyagkiyVitalatCamembert45125'
  | 'cheeseMyagkiyVitalatBrie60125'
  | 'cheeseMyagkiyPresidentCamembert45125'
  | 'cheeseMyagkiyPresidentPetitBrie60125'
  | 'cheeseMyagkiyDankeCamembert50125'
  | 'cheeseMyagkiyDankeCamembertTruffle50100'
  | 'cheeseMyagkiyBergerCamembert50125'
  | 'cheeseMyagkiyTemplierCamembertWhiteMold50125'
  | 'creamCheesePleasureBlueMold70'
  | 'creamCheesePleasureBleuBlueMoldAlmond70'
  | 'creamCheeseDorbluSlicedSmetana80'
  | 'cheeseNaturaSelectionBlueCheese100'
  | 'cheeseNaturaSelectionBrieTruffle50100'
  | 'cheeseMyagkiyPresidentBrie60200'
  | 'cheesePresidentSnackALaFrancaise60170'
  | 'cheeseMyagkiyDankeBrie50125'
  | 'cheeseDorbluBlueMold100'
  | 'cheeseVurdInsterburgClassicBlueMold100'
  | 'cheeseNaturaSelectionBrie60125'
  | 'cheeseNaturaSelectionCamembert50125'
  | 'cheeseWhiteCheeseZhukovkaBrie60125'
  | 'cheeseWhiteCheeseZhukovkaCamembertBeliy50125'
  | 'cheeseWhiteCheeseZhukovkaCamembertGrill50125'
  | 'cheesePlateVkusnyyStandartSkazochnyyVoyazh185'
  | 'cheesePlateVkusnyyStandartN7185'
  | 'cheeseWeightedBlueWhiteMold'
  | 'cheeseWeightedAged'
  | 'cheeseWeightedBrestLitovskSavierMezanVyderzhannyy'
  | 'cheeseAlherdDzhyugasKolotyy45150'
  | 'cheeseAlherdParmesanClassicKolotyy45150'
  | 'cheeseAlherdGojusVyderzhKopchenyy45150'
  | 'cheeseDankeSverhtverdyyParmesan6M100'
  | 'cheeseDankeParmesan9MKopchenyy100'
  | 'cheeseSverhtverdyyParmesanKopchenyy100'
  | 'cheeseSverhtverdyyParmesanBrusok180'
  | 'cheeseDankeParmesan9MBrusok180'
  | 'cheeseDankeParmesan6MBrusok180'
  | 'cheeseDankeParmesan3M180'
  | 'cheeseDankeParmesan6MTermoupak180'
  | 'cheeseMolochnyyMirParmesanDeLux12M250'
  | 'cheeseMolochnyyMirPrezidentskiy250'
  | 'cheeseMolochnyyMirParmesanDeLux9M250'
  | 'cheeseMolochnyyMirGrodnenskayaVezhaGold250'
  | 'cheeseMolochnyyMirKronesChernyyTryufel250'
  | 'cheeseMolochnyyMirKronesBelyyTryufel250'
  | 'cheeseDankeParmesan9MBumUp180'
  | 'cheeseDankeParmesan6MBumUp180'
  | 'cheeseMolochnyyMirGorodenPazhitnik250'
  | 'cheeseMolochnyyMirGorodenKlyukva250'
  | 'cheeseMolochnyyMirGoroden250'
  | 'cheeseBabushkinaKrynkaBeatrisGriby200'
  | 'cheeseBabushkinaKrynkaChevre200'
  | 'cheeseBabushkinaKrynkaParmizanoDeLux200'
  | 'cheeseBabushkinaKrynkaGraviieraPaprika200'
  | 'cheesePlavlenyyPresidentSyrnayaKollektsiya140'
  | 'cheesePlavlenyyPresidentKlassicheskayaKollektsiya140'
  | 'cheesePlavlenyyPresidentSlivochnyy140'
  | 'cheesePlavlenyyCreamburgChetyreSyra130'
  | 'cheesePlavlenyyCreamburgSlivochnyy130'
  | 'cheesePlavlenyyHochlandAssortiSiyanie140'
  | 'cheesePlavlenyyHochlandAssortiSlivochnyyBekon140'
  | 'cheesePlavlenyyHochlandSlivochnyy140'
  | 'cheesePlavlenyyHochlandAssortiSGribami140'
  | 'cheesePlavlenyyHochlandAssortiZheltoe140'
  | 'cheesePlavlenyyHochlandAssortiMyasnoe140'
  | 'cheesePlavlenyyPresidentChizburger150'
  | 'cheesePlavlenyyPresidentSlivochnyyLomtevoy150'
  | 'cheesePlavlenyyPresidentMaasdam150'
  | 'cheesePlavlenyyCreamburgChedder140'
  | 'cheesePlavlenyyCreamburgChetyreSyra140'
  | 'cheesePlavlenyyCreamburgSlivochnyy140'
  | 'cheesePlavlenyyHochlandSendvich150'
  | 'cheesePlavlenyyHochlandSVetchinoy150'
  | 'cheesePlavlenyyHochlandAssortiLomtevoy150'
  | 'cheesePlavlenyyHochlandChizburgerLomtevoy150'
  | 'cheesePlavlenyyVitakoSVetchinoy130'
  | 'cheesePlavlenyyVitakoSlivochnyy130'
  | 'cheesePlavlenyyVitakoBurgerSlivochnyy200'
  | 'cheesePlavlenyyBurgerChedder200'
  | 'cheeseMyagkiyPresidentRoyalBleu125'
  | 'cheeseGalbaniBlueCheese125'
  | 'cheeseMozerBlueCheese100'
  | 'cheeseRokfortiBlueCheese130'
  | 'cheeseTemplierBlueCheese130'
  | 'yogurtErmigHyperHighProteinKlubnika160'
  | 'yogurtErmigHyperHighProteinMango160'
  | 'pudingErmanHyperHighProteinKaramele'
  | 'pudingErmanHyperHighProteinVanil'
  | 'pudingErmanHyperHighProteinShokolad'
  | 'cheeseVesovoySuluguniSavushkinProdukt'
  | 'cheesePolutterdyyBonfestoSuluguni200'
  | 'cheesePolutterdyyBonfestoMotsarellaPizza250'
  | 'cheesePolutterdyyBonfestoMotsarellaPizza370'
  | 'cheeseVesovoyHomeCheeseSuluguni1Kg'
  | 'cheeseVesovoyHomeCheeseMotsarellaGold1Kg'
  | 'cheeseVesovoyHomeCheeseLambriKlassicheskiy1Kg'
  | 'cheeseVesovoyHomeCheeseLombreeLegkiy1Kg'
  | 'cheeseVesovoyLandersSuluguni400'
  | 'cheeseVesovoyLandersMotsarellaGold400'
  | 'cheeseVesovoyLandersSuluguni200'
  | 'cheesePolutterdyyVerkhniyLugSuluguni240'
  | 'cheeseMyagkiyUdachnyyVyborAdygeyskiy1Kg'
  | 'cheeseMyagkiyVerkhniyLugRikotta180'
  | 'cheeseMyagkiyVerkhniyLugAdygeyskiyLegkiy310'
  | 'cheeseMyagkiyGalbaniRikotta230'
  | 'cheeseGalbaniStrachatella250'
  | 'cheeseGalbaniBurrata200'
  | 'cheeseGalbaniBurrataMini125'
  | 'cheeseUmalatSuluguni120'
  | 'cheeseUnagrandeMotsarellaProteinovyyBezLaktozy120'
  | 'cheeseBondjornoMotsarella120'
  | 'cheesePlavlenyyAlantal62Shokoladnyy140'
  | 'cheesePlavlenyyAlantal60Slivochnyy140'
  | 'cheesePlavlenyyAlantal65Kopchenyy140'
  | 'cheeseSukhoyPostavyGorodokCheeseBallsKopchenayaPaprika'
  | 'cheeseSukhoyPostavyGorodokCheeseBallsLukRepchatyy'
  | 'cheeseSukhoyPostavyGorodokCheeseBallsChesnok'

export type ProductImage = {
  name: string
  src: string
  source: string
}

export const productImages: Record<ProductImageKey, ProductImage> = {
  ehrmann: {
    name: 'Сливки Эрманн 100г',
    src: import.meta.env.BASE_URL + 'products/ehrmann-cream-100g.webp',
    source:
      'https://tornado.shop/molochnaya-produkciya/slivki/slivki-kampina-100g-10-d-kofe-kampina-bzmzh/',
  },
  alpengurt: {
    name: 'Сливки Альпенгурт 100г',
    src: import.meta.env.BASE_URL + 'products/alpengurt-cream-100g.webp',
    source: 'https://alpengurt.ru/products/portsionnye-slivki/103-kartinka',
  },
  molochnyyMir: {
    name: 'Сливки Молочный мир 0.5л',
    src: import.meta.env.BASE_URL + 'products/molochnyy-mir-cream-0-5l.webp',
    source: 'https://emall.by/product/934364',
  },
  svezhiyeNovosti: {
    name: 'Сливки Свежие новости 430г бут.',
    src: import.meta.env.BASE_URL + 'products/svezhiye-novosti-cream-430g.webp',
    source: 'Фото пользователя',
  },
  brestLitovsk: {
    name: 'Сливки Брест-Литовск 250г бут.',
    src: import.meta.env.BASE_URL + 'products/brest-litovsk-cream-250g.webp',
    source: 'Фото пользователя',
  },
  smetanaBrestLitovsk380: {
    name: 'Сметана ТМ Брест-Литовск 380г пл.ст.',
    src: import.meta.env.BASE_URL + 'products/smetana-brest-litovsk-380g.webp',
    source: 'Фото пользователя',
  },
  smetanaBrestLitovsk180: {
    name: 'Сметана ТМ Брест-литовск в пл.ст. 180г',
    src: import.meta.env.BASE_URL + 'products/smetana-brest-litovsk-180g.webp',
    source: 'Фото пользователя',
  },
  smetanaMinskayaMarka180: {
    name: 'Сметана Минская марка 180г пл.ст.',
    src: import.meta.env.BASE_URL + 'products/smetana-minskaya-marka-180g.webp',
    source: 'Фото пользователя',
  },
  smetanaSvezhiyeNovosti380: {
    name: 'Сметана Свежие новости 380г пл.ст.',
    src:
      import.meta.env.BASE_URL + 'products/smetana-svezhiye-novosti-380g.webp',
    source: 'Фото пользователя',
  },
  smetanaSvezhiyeNovosti180: {
    name: 'Сметана Свежие новости 180г пл.ст.',
    src:
      import.meta.env.BASE_URL + 'products/smetana-svezhiye-novosti-180g.webp',
    source: 'Фото пользователя',
  },
  smetanaZdravushka180: {
    name: 'Сметана Здравушка 180г пл.ст.',
    src: import.meta.env.BASE_URL + 'products/smetana-zdravushka-180g.webp',
    source: 'Фото пользователя',
  },
  smetanaMolochnyyMir200: {
    name: 'Сметана Молочный мир 200г пл.ст.',
    src: import.meta.env.BASE_URL + 'products/smetana-molochnyy-mir-200g.webp',
    source: 'Фото пользователя',
  },
  smetanaVPlenkeRazlichnoyZhirkosti: {
    name: 'Сметана в пленке различной жирности',
    src:
      import.meta.env.BASE_URL +
      'products/smetana-v-plenke-razlichnoy-zhirkosti.webp',
    source: 'Фото пользователя',
  },
  margarinySpredyAssorte: {
    name: 'Маргарины/спреды в асс-те',
    src: import.meta.env.BASE_URL + 'products/margariny-spredy-v-assorte.webp',
    source: 'Фото пользователя',
  },
  masloToplenoe: {
    name: 'Масло топленое',
    src: import.meta.env.BASE_URL + 'products/maslo-toplenoe.webp',
    source: 'Фото пользователя',
  },
  kremNaRastitelnykhMaslakhDeOlio: {
    name: 'Крем на растительных маслах De Olio',
    src:
      import.meta.env.BASE_URL +
      'products/krem-na-rastitelnykh-maslakh-de-olio.webp',
    source: 'Фото пользователя',
  },
  masloSlivochnoe1: {
    name: 'Масло сливочное',
    src: import.meta.env.BASE_URL + 'products/maslo-slivochnoe-1.webp',
    source: 'Фото пользователя',
  },
  masloSlivochnoe2: {
    name: 'Масло сливочное',
    src: import.meta.env.BASE_URL + 'products/maslo-slivochnoe-2.webp',
    source: 'Фото пользователя',
  },
  masloSlivochnoeSavushkin: {
    name: 'Масло сливочное Савушкин',
    src: import.meta.env.BASE_URL + 'products/maslo-slivochnoe-savushkin.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoySavushkinLegkiyAss415: {
    name: 'Йогурт питьевой Савушкин Легкий в асс 415г бут.',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-savushkin-legkiy-assorted-415g.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoySavushkinAss415: {
    name: 'Йогурт питьевой Савушкин в асс 415г бут',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-savushkin-assorted-415g.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoyOptimalAss415: {
    name: 'Йогурт питьевой Оптималь в асс 415г бут',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-optimal-assorted-415g.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoyOptimalBezSakhara415: {
    name: 'Йогурт питьевой Оптималь без сахара, 2%, 415 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-optimal-bez-sakhara-415g.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoyBabushkinaKrinkaBezSakhara15430: {
    name: 'Йогурт питьевой Бабушкина крынка без сахара, 1.5%, 430 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-babushkina-krinka-bez-sakhara-15-430g.webp',
    source: 'Фото пользователя',
  },
  yogurtBabushkinaKrinkaZemlyanikaBezDobavleniyaSakhara15430: {
    name: 'Йогурт Бабушкина крынка земляника, без добавления сахара, 1.5%, 430 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-babushkina-krinka-zemlyanika-bez-dobavleniya-sakhara-15-430g.webp',
    source: 'Фото пользователя',
  },
  bioyogurtPitievoyParmalatBezlaktoznyyAss290: {
    name: 'Биойогурт питьевой Parmalat безлактозный в асс 290 г',
    src:
      import.meta.env.BASE_URL +
      'products/bioyogurt-pitievoy-parmalat-bezlaktoznyy-ass-290g.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoyMozhnoBezlaktoznyyAss430: {
    name: 'Йогурт питьевой #Можно безлактозный в асс 430 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-mozhno-bezlaktoznyy-ass-430g.webp',
    source: 'Фото пользователя',
  },
  bioyogurtPitievoyAktibioBezSakhara18Ass260: {
    name: 'Биойогурт питьевой АктиБио без сахара 1.8% в асс 260 г',
    src:
      import.meta.env.BASE_URL +
      'products/bioyogurt-pitievoy-aktibio-bez-sakhara-18-ass-260g.webp',
    source: 'Фото пользователя',
  },
  yogurtYoguruProbiotik15PetBut320: {
    name: 'Йогурт обог пробиотиком Yoguru 1.5% 320г пэт-бут',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-yoguru-probiotik-15-pet-but-320g.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoyDiaVita15280: {
    name: 'Йогурт питьевой Dia Vita 1.5% 280 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-dia-vita-15-280g.webp',
    source: 'Фото пользователя',
  },
  kokteylYoMilkPtotein15200: {
    name: 'Коктейль YoMilk Ptotein 1,5% 200мл',
    src:
      import.meta.env.BASE_URL +
      'products/kokteyl-yomilk-ptotein-15-200ml.webp',
    source: 'Фото пользователя',
  },
  kokteylMolochnyyFitElitObezzhirennyyProteynovyy500: {
    name: 'Коктейль молочный FitElit обезжиренный, протеиновый, 500 г',
    src:
      import.meta.env.BASE_URL +
      'products/kokteyl-molochnyy-fitelit-obezhirennyy-proteynovyy-500g.webp',
    source: 'Фото пользователя',
  },
  bioSkyrExponenta3v1500: {
    name: 'EXPONENTA BIO-SKYR 3 в 1 500 г.',
    src:
      import.meta.env.BASE_URL + 'products/bio-skyr-exponenta-3-v-1-500g.webp',
    source: 'Фото пользователя',
  },
  kefirExponenta450: {
    name: 'EXPONENTA кефирная 450г',
    src: import.meta.env.BASE_URL + 'products/kefir-exponenta-450g.webp',
    source: 'Фото пользователя',
  },
  yogurtBifido15Yoguru125: {
    name: 'Йогурт с бифидо. 1,5%, 125 г Yoguru',
    src:
      import.meta.env.BASE_URL + 'products/yogurt-bifido-15-yoguru-125g.webp',
    source: 'Фото пользователя',
  },
  yogurtParmalatComfortBezlaktoznyy35BezZmzh130: {
    name: 'Йогурт PARMALAT Comfort безлактозный 3,5% без змж 130г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-parmalat-comfort-bezlaktoznyy-35-bez-zmzh-130g.webp',
    source: 'Фото пользователя',
  },
  bioyogurtAktibioBezSakhara3130: {
    name: 'Биойогурт Актибио без сахара 3% 130г',
    src:
      import.meta.env.BASE_URL +
      'products/bioyogurt-aktibio-bez-sakhara-3-130g.webp',
    source: 'Фото пользователя',
  },
  yogurtGreekMolochnyyMir18140: {
    name: 'Йогурт Греческий Молочный Мир, 1.8%, 140 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-greek-molochnyy-mir-18-140g.webp',
    source: 'Фото пользователя',
  },
  yogurtGreekEpicaNatural25130: {
    name: 'Йогурт греческий Epica натуральный, 2.5%, 130 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-greek-epica-natural-25-130g.webp',
    source: 'Фото пользователя',
  },
  kokteylMolochyyTopPauerProtein1450: {
    name: 'Молочный коктейль Топ пауэр с высоким содержанием белка, 1%, 450 г',
    src:
      import.meta.env.BASE_URL +
      'products/kokteyl-molochnyy-top-pauer-protein-1-450g.webp',
    source: 'Фото пользователя',
  },
  smetanaAsablivayaA212330: {
    name: 'Сметана Асаблівая А2 12%, 330 г',
    src:
      import.meta.env.BASE_URL + 'products/smetana-asablivaya-a2-12-330g.webp',
    source: 'Фото пользователя',
  },
  bioyogurtAsablivyA236330: {
    name: 'Биойогурт Асаблівы А2 3.6%, 330 г',
    src:
      import.meta.env.BASE_URL + 'products/bioyogurt-asablivy-a2-36-330g.webp',
    source: 'Фото пользователя',
  },
  yogurtGreek2Rogachev140Stakan: {
    name: 'Йогурт Греческий 2% 140 г Рогачевъ стакан',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-greek-2-rogachev-140g-stakan.webp',
    source: 'Фото пользователя',
  },
  yogurtGreekEcoGreco: {
    name: 'Йогурт Греческий Eco Greco',
    src: import.meta.env.BASE_URL + 'products/yogurt-greek-eco-greco.webp',
    source: 'Фото пользователя',
  },
  yogurtYoguruBifidobakterii15310: {
    name: 'Йогурт Yoguru с бифидобактериями, 1.5%, 310 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-yoguru-bifidobakterii-15-310g.webp',
    source: 'Фото пользователя',
  },
  yogurtYoguruGreekBezSakhara15180: {
    name: 'Йогурт Yoguru Греческий, без сахара, 1.5%, 180 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-yoguru-greek-bez-sakhara-15-180g.webp',
    source: 'Фото пользователя',
  },
  yogurtMolochnyyMirBelorusskiy2150: {
    name: 'Йогурт Молочный мир Белорусский, 2%, 150 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-molochnyy-mir-belorusskiy-2-150g.webp',
    source: 'Фото пользователя',
  },
  yogurtGreekTeosNatural2250: {
    name: 'Йогурт греческий Teos натуральный 2% 250 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-greek-teos-natural-2-250g.webp',
    source: 'Фото пользователя',
  },
  yogurtGustoyTeosGreek2140: {
    name: 'Йогурт густой Teos, греческий, 2 %, 140 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-gustoy-teos-greek-2-140g.webp',
    source: 'Фото пользователя',
  },
  kefirExponentaNormPro500: {
    name: 'EXPONENTA NORM-PRO 500 г.',
    src:
      import.meta.env.BASE_URL + 'products/kefir-exponenta-norm-pro-500g.webp',
    source: 'Фото пользователя',
  },
  milkAsablivayeA2Pasterizovannoe36075: {
    name: 'Молоко Асаблівае А2 пастеризованное, 3.6%, 0.75 л',
    src:
      import.meta.env.BASE_URL +
      'products/milk-asablivaye-a2-pasterizovannoe-36-075l.webp',
    source: 'Фото пользователя',
  },
  kefirAsablivyA236075: {
    name: 'Кефир Асаблівы А2, 3.6%, 0.75 кг',
    src: import.meta.env.BASE_URL + 'products/kefir-asablivy-a2-36-075kg.webp',
    source: 'Фото пользователя',
  },
  milkMozhnoBezlaktoznoePasterizovannoe32093: {
    name: 'Молоко #Можно безлактозное пастеризованное, 3.2%, 0.93 л',
    src:
      import.meta.env.BASE_URL +
      'products/milk-mozhno-bezlaktoznoe-pasterizovannoe-32-093l.webp',
    source: 'Фото пользователя',
  },
  kefirMozhnoBezlaktoznyy32093: {
    name: 'Кефир #Можно безлактозный, 3.2%, 0.93 кг',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-mozhno-bezlaktoznyy-32-093kg.webp',
    source: 'Фото пользователя',
  },
  kefirnyyProduktBioFit25095: {
    name: 'Кефирный продукт БиоFit 2.5%, 0.95 кг',
    src:
      import.meta.env.BASE_URL +
      'products/kefirnyy-produkt-biofit-25-095kg.webp',
    source: 'Фото пользователя',
  },
  kefirnyyProduktBioFit25048: {
    name: 'Кефирный продукт БиоFit 2.5%, 0.48 кг',
    src:
      import.meta.env.BASE_URL +
      'products/kefirnyy-produkt-biofit-25-048kg.webp',
    source: 'Фото пользователя',
  },
  smetanaBezlaktoznayaMolochnyeGorki20300: {
    name: 'Сметана безлактозная «Молочные горки» в стакане 20%, 300 г.',
    src:
      import.meta.env.BASE_URL +
      'products/smetana-bezlaktoznaya-molochnye-gorki-20-300g.webp',
    source: 'Фото пользователя',
  },
  smetana1MMolochnyyBezlaktoznaya20380: {
    name: 'Сметана 1М Молочный безлактозная, 20%, 380 г',
    src:
      import.meta.env.BASE_URL +
      'products/smetana-1m-molochnyy-bezlaktoznaya-20-380g.webp',
    source: 'Фото пользователя',
  },
  syrTverdyyActiveLifeBezlaktoznyy45200: {
    name: 'Сыр твердый Active life безлактозный, 45%, 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/syr-tverdyy-active-life-bezlaktoznyy-45-200g.webp',
    source: 'Фото пользователя',
  },
  syrSverkhtverdyyDankeParmesan180: {
    name: 'Сыр сверхтвердый Danke Пармезан, 6 месяцев созревания, треугольник, 40%, 180 г',
    src:
      import.meta.env.BASE_URL +
      'products/syr-sverkhtverdyy-danke-parmezan-40-180g.webp',
    source: 'Фото пользователя',
  },
  syrDankeParmesan180: {
    name: 'Сыр DANKE «Пармезан» 6 месяцев созревания, сверхтвердый 40%, 180 г.',
    src: import.meta.env.BASE_URL + 'products/syr-danke-parmezan-40-180g.webp',
    source: 'Фото пользователя',
  },
  exponentaFitnessCheeseBezLaktozy: {
    name: 'EXPONENTA FITNESS CHEESE без лактозы',
    src:
      import.meta.env.BASE_URL +
      'products/exponenta-fitness-cheese-bez-laktozy.webp',
    source: 'Фото пользователя',
  },
  napitokKisloMolochyyExponenta250: {
    name: 'Напиток кисломолочный Exponenta 250 г',
    src:
      import.meta.env.BASE_URL +
      'products/napitok-kislo-molochnyy-exponenta-250g.webp',
    source: 'Фото пользователя',
  },
  milkMozhnoBezlaktoznoeSterilizovannoe321: {
    name: 'Молоко #Можно безлактозное стерилизованное, 3.2%, 1 л',
    src:
      import.meta.env.BASE_URL +
      'products/milk-mozhno-bezlaktoznoe-sterilizovannoe-32-1l.webp',
    source: 'Фото пользователя',
  },
  milkSterilizovannyyMolochnyyMirBezlaktoznyy321: {
    name: 'Молоко стерилизованное "Молочный Мир" безлактозное 3.2% 1л',
    src:
      import.meta.env.BASE_URL +
      'products/milk-sterilizovannyy-molochnyy-mir-bezlaktoznyy-32-1l.webp',
    source: 'Фото пользователя',
  },
  napitokMolochnyyParmalatProteinBezlaktoznyy181: {
    name: 'Напиток молочный Parmalat Protein безлактозный ультрапастеризованный 1.8%  1л',
    src:
      import.meta.env.BASE_URL +
      'products/napitok-molochnyy-parmalat-protein-bezlaktoznyy-18-1l.webp',
    source: 'Фото пользователя',
  },
  milkParmalatProteinBezlaktoznoe1805: {
    name: 'Молоко Parmalat Protein безлактозное, 1.8%, 0.5 л',
    src:
      import.meta.env.BASE_URL +
      'products/milk-parmalat-protein-bezlaktoznoe-18-05l.webp',
    source: 'Фото пользователя',
  },
  slivkiRogachevPitievyeBezlaktoznye1102: {
    name: 'Сливки Рогачевъ питьевые, безлактозные, стерилизованные, 11%, 0.2 л',
    src:
      import.meta.env.BASE_URL +
      'products/slivki-rogachev-pitievye-bezlaktoznye-11-02l.webp',
    source: 'Фото пользователя',
  },
  syrokTvorozhnyyActiveProtein580: {
    name: 'Сырок творожный Active Protein 5%, 80 г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-tvorozhnyy-active-protein-5-80g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirBabushkinaKrynkaChernikaBezSakhara1845: {
    name: 'Сырок глазир ТМ"Бабушкина крынка" черника б сах 18% 45г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-babushkina-krynka-chernika-bez-sakhara-18-45g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirBabushkinaKrynkaKakaoBezSakhara1845: {
    name: 'Сырок глазир ТМ"Бабушкина крынка" б сах какао 18% 45 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-babushkina-krynka-kakao-bez-sakhara-18-45g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirovannyyMinskayaMarkaBezSakhara45: {
    name: 'Сырок глазированный Минская марка без сахара 45 г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazirovannyy-minskaya-marka-bez-sakhara-45g.webp',
    source: 'Фото пользователя',
  },
  yogurtExponentaGreekObezzhirennyyBezSakhara150: {
    name: 'Йогурт Exponenta Greek обезжиренный, без сахара, 150 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-exponenta-greek-obezhirennyy-bez-sakhara-150g.webp',
    source: 'Фото пользователя',
  },
  exponentaHighPro160: {
    name: 'EXPONENTA HIGH-PRO 160г',
    src: import.meta.env.BASE_URL + 'products/exponenta-high-pro-160g.webp',
    source: 'Фото пользователя',
  },
  milkSgushchennoeBezlaktoznoeRogachev380: {
    name: 'Молоко сгущенное безлактозное РОГАЧЕВЪ, 380г',
    src:
      import.meta.env.BASE_URL +
      'products/milk-sgushchennoe-bezlaktoznoe-rogachev-380g.webp',
    source: 'Фото пользователя',
  },
  masloSladkoslivochBezlaktoznoe1MMolochnyy825: {
    name: 'Масло сладкосливоч безлактозное 1М Молочный 82.5%',
    src:
      import.meta.env.BASE_URL +
      'products/maslo-sladoslivoch-bezlaktoznoe-1m-molochnyy-825.webp',
    source: 'Фото пользователя',
  },
  masloSladkoslivochnoeNesolenoeA2: {
    name: 'Масло сладкосливочное несоленое А2',
    src:
      import.meta.env.BASE_URL +
      'products/maslo-sladoslivochnoe-nesolenoe-a2.webp',
    source: 'Фото пользователя',
  },
  yogurtMolochnyyMirGreek2BezZmzh280: {
    name: 'Йогурт МОЛОЧНЫЙ МИР Греческий 2%, без змж, 280г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-molochnyy-mir-greek-2-bez-zmzh-280g.webp',
    source: 'Фото пользователя',
  },
  yogurtGreekMolochnyyMir2500: {
    name: 'Йогурт греческий Молочный Мир 2%, 500 г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-greek-molochnyy-mir-2-500g.webp',
    source: 'Фото пользователя',
  },
  tvorogBezlaktoznyyActiveLife5MolochnyyMir220: {
    name: 'Творог безлактозный ActiVe life 5% ТМ Молочный мир (220 г)',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-bezlaktoznyy-active-life-5-molochnyy-mir-220g.webp',
    source: 'Фото пользователя',
  },
  tvorogBezlaktoznyeMolochnyeGorki5180: {
    name: 'Творог безлактозные «Молочные горки» 5%, 180 г.',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-bezlaktoznye-molochnye-gorki-5-180g.webp',
    source: 'Фото пользователя',
  },
  tvorogZernennyyYasBelousVyaskovyObezzhirennyy200: {
    name: 'Творог зерненый Ясь Белоус вясковы, обезжиренный, 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-zernennyy-yas-belous-vyaskovy-obezhirennyy-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogA2MassovayaDolyaZhira7: {
    name: 'Творог А2 массовая доля жира 7%',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-a2-massovaya-dolya-zhira-7.webp',
    source: 'Фото пользователя',
  },
  exponentaTvorozhnaya: {
    name: 'Exponenta творожная',
    src: import.meta.env.BASE_URL + 'products/exponenta-tvorozhnaya.webp',
    source: 'Фото пользователя',
  },
  yogurtnayaGruppaDanonAss: {
    name: 'Йогуртная группа Данон в асс',
    src:
      import.meta.env.BASE_URL +
      'products/yogurtnaya-gruppa-danon-assorted.webp',
    source: 'Фото пользователя',
  },
  bioyogurtYogurtA2AsablivyAss330: {
    name: 'Биойогурт/йогурт А2 АСАБЛИВЫ в асс 330г ст.бан',
    src:
      import.meta.env.BASE_URL +
      'products/bioyogurt-yogurt-a2-asablivy-assorted-330g.webp',
    source: 'Фото пользователя',
  },
  napitokMolochnyyMirYogofitAss420: {
    name: 'Напиток Молочный мир Йогофит в асс 420г бут',
    src:
      import.meta.env.BASE_URL +
      'products/napitok-molochnyy-mir-yogofit-assorted-420g.webp',
    source: 'Фото пользователя',
  },
  napitokYogurtnyyMolochnyyMirUznayMirAss420: {
    name: 'Напиток йогуртный Молочный мир Узнай мир в асс 420г бут',
    src:
      import.meta.env.BASE_URL +
      'products/napitok-yogurtnyy-molochnyy-mir-uznay-mir-assorted-420g.webp',
    source: 'Фото пользователя',
  },
  yogurtZdravushkaGrecheskiyAss430: {
    name: 'Йогурт Здравушка Греческий в асс 430г бут',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-zdravushka-grecheskiy-assorted-430g.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoyYoguruProbiotikAss320: {
    name: 'Йогурт питьевой Yoguru с пробиотиком в асс 320г бут',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-yoguru-probiotik-assorted-320g.webp',
    source: 'Фото пользователя',
  },
  yogurtYoguruAss500: {
    name: 'Йогурт Yoguru в асс 500г пюр пак',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-yoguru-assorted-500g-puree-pack.webp',
    source: 'Фото пользователя',
  },
  yogurtSavushkinAss120: {
    name: 'Йогурт Савушкин в асс 120г пл.ст',
    src:
      import.meta.env.BASE_URL + 'products/yogurt-savushkin-assorted-120g.webp',
    source: 'Фото пользователя',
  },
  yogurtTeosGrecheskiyAss250: {
    name: 'Йогурт TEOS Греческий в асс 250г пл. ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-teos-grecheskiy-assorted-250g.webp',
    source: 'Фото пользователя',
  },
  yogurtApetiAss105: {
    name: 'Йогурт Апети в асс 105г пл.ст',
    src: import.meta.env.BASE_URL + 'products/yogurt-apeti-assorted-105g.webp',
    source: 'Фото пользователя',
  },
  yogurtEpicaCrispyAss140: {
    name: 'Йогурт EPICA CRISPY в асс 140г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-epica-crispy-assorted-140g.webp',
    source: 'Фото пользователя',
  },
  yogurtMolochnyyMirBeloruskiyAss150350: {
    name: 'Йогурт Молочный мир Белорусский в асс 150-350г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-molochnyy-mir-beloruskiy-assorted-150-350g.webp',
    source: 'Фото пользователя',
  },
  yogurtYoguruAss310: {
    name: 'Йогурт Yoguru в асс 310г пл.ст',
    src: import.meta.env.BASE_URL + 'products/yogurt-yoguru-assorted-310g.webp',
    source: 'Фото пользователя',
  },
  yogurtYoguruAss125: {
    name: 'Йогурт Yoguru в асс 125г пл.ст',
    src: import.meta.env.BASE_URL + 'products/yogurt-yoguru-assorted-125g.webp',
    source: 'Фото пользователя',
  },
  pastaTvorozhnayaSavushkinAss100120: {
    name: 'Паста творожная Савушкин в асс 100г/120г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/pasta-tvorozhnaya-savushkin-assorted-100-120g.webp',
    source: 'Фото пользователя',
  },
  yogurtTeosGrecheskiyAss140: {
    name: 'Йогурт TEOS Греческий в асс 140г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-teos-grecheskiy-assorted-140g.webp',
    source: 'Фото пользователя',
  },
  yogurtSuperkidAss103: {
    name: 'Йогурт СуперКид в асс 103г пл.ст',
    src:
      import.meta.env.BASE_URL + 'products/yogurt-superkid-assorted-103g.webp',
    source: 'Фото пользователя',
  },
  yogurtBellaktSweetHeartAss150: {
    name: 'Йогурт Беллакт Sweet Heart в асс 150г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-bellakt-sweet-heart-assorted-150g.webp',
    source: 'Фото пользователя',
  },
  desertTvorozhnyyGrandDuetAss135: {
    name: 'Десерт творожный GRAND DUET в асс 135г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/desert-tvorozhnyy-grand-duet-assorted-135g.webp',
    source: 'Фото пользователя',
  },
  yogurtMolochnyyMirYogoFruitAss150: {
    name: 'Йогурт Молочный мир Yogo-fruit в асс 150г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-molochnyy-mir-yogo-fruit-assorted-150g.webp',
    source: 'Фото пользователя',
  },
  yogurtYogoBubbleAss120: {
    name: 'Йогурт Yogo Bubble в асс 120г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-yogo-bubble-assorted-120g.webp',
    source: 'Фото пользователя',
  },
  yogurtBabushkinaKrinkaCreamyAss230: {
    name: 'Йогурт Бабушкина крынка Creamy в асс 230г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-babushkina-krinka-creamy-assorted-230g.webp',
    source: 'Фото пользователя',
  },
  yogurtBabushkinaKrinkaDetoksAss230: {
    name: 'Йогурт Бабушкина крынка Детокс в асс 230г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-babushkina-krinka-detoks-assorted-230g.webp',
    source: 'Фото пользователя',
  },
  yogurtEcoGrecoGrecheskiyAss230310: {
    name: 'Йогурт Eco Greco Греческий в асс 230-310г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-eco-greco-grecheskiy-assorted-230-310g.webp',
    source: 'Фото пользователя',
  },
  tvorogMyagkiySavushkinNezhnyy5125: {
    name: 'Творог мягкий Савушкин Нежный 5% 125г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-myagkiy-savushkin-nezhnyy-5-125g.webp',
    source: 'Фото пользователя',
  },
  tvorogMyagkiySavushkinNezhnyyObezhir125: {
    name: 'Творог мягкий Савушкин Нежный обезжир 125г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-myagkiy-savushkin-nezhnyy-obezhir-125g.webp',
    source: 'Фото пользователя',
  },
  tvorogMyagkiyMinskayaMarka4150: {
    name: 'Творог мягкий Минская марка 4% 150г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-myagkiy-minskaya-marka-4-150g.webp',
    source: 'Фото пользователя',
  },
  tvorogZernenyMinskayaMarka5140: {
    name: 'Творог зерненый Минская марка 5% 140г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-zerneny-minskaya-marka-5-140g.webp',
    source: 'Фото пользователя',
  },
  tvorogZernenyYasBelousVyaskovy3200: {
    name: 'Творог зерненый Ясь Белоус Вясковы 3% 200г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-zerneny-yas-belous-vyaskovy-3-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogZernenySavushkin5200: {
    name: 'Творог зерненый Савушкин 5% 200г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-zerneny-savushkin-5-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogZernenySavushkin5130: {
    name: 'Творог зерненый Савушкин 5% 130г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-zerneny-savushkin-5-130g.webp',
    source: 'Фото пользователя',
  },
  tvorogZernenySavushkinSNapolnitelem130: {
    name: 'Творог зерненый Савушкин с наполнителем 130г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-zerneny-savushkin-s-napolnitelem-130g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirTopShokolad40: {
    name: 'Сырок глазир ТОП шоколад 40г',
    src:
      import.meta.env.BASE_URL + 'products/syrok-glazir-top-shokolad-40g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirTopKlubnika40: {
    name: 'Сырок глазир ТОП клубника 40г',
    src:
      import.meta.env.BASE_URL + 'products/syrok-glazir-top-klubnika-40g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirTopMalinaVBeloyGlazuri40: {
    name: 'Сырок глазир ТОП малина в белой глазури 40г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-top-malina-v-beloy-glazuri-40g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirTopChernikaVBeloyGlazuri40: {
    name: 'Сырок глазир ТОП черника в белой глазури 40г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-top-chernika-v-beloy-glazuri-40g.webp',
    source: 'Фото пользователя',
  },
  syrokTopKh2KaramelSPechenyem45: {
    name: 'Сырок ТОПх2 карамель с печеньем 45г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-top-kh2-karamel-s-pechenyem-45g.webp',
    source: 'Фото пользователя',
  },
  syrokTopKh2SolenayaKaramel45: {
    name: 'Сырок ТОПх2 соленая карамель 45г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-top-kh2-solenaya-karamel-45g.webp',
    source: 'Фото пользователя',
  },
  syrokTopKh2Kokos45: {
    name: 'Сырок ТОПх2 кокос 45г',
    src: import.meta.env.BASE_URL + 'products/syrok-top-kh2-kokos-45g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirMiShu50Folga: {
    name: 'Сырок глазир Ми-шу! 50г фольга',
    src:
      import.meta.env.BASE_URL + 'products/syrok-glazir-mi-shu-50g-folga.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirMiShuSKakao50Folga: {
    name: 'Сырок глазир Ми-шу!с какао 50г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-mi-shu-s-kakao-50g-folga.webp',
    source: 'Фото пользователя',
  },
  syrkiGlazirBabushkinaKrinkaVeselyeVnuchataAss4045: {
    name: 'Сырки глазир Бабушкина крынка/Веселые внучата в асс 40-45г фольга/флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syrki-glazir-babushkina-krinka-veselye-vnuchata-assorted-40-45g.webp',
    source: 'Фото пользователя',
  },
  syrkiGlazirYasBelousKletskaKrinachkaAss45: {
    name: 'Сырки глазир Ясь Белоус/Клецкая крыначка 45г флоу-пак в асс',
    src:
      import.meta.env.BASE_URL +
      'products/syrki-glazir-yas-belous-kletska-krinachka-assorted-45g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirMolochnyyMirAss40: {
    name: 'Сырок глазир Молочный мир в асс 40г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-molochnyy-mir-assorted-40g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  pirozhnoeBellaktAss75100: {
    name: 'Пирожное Беллакт в асс 75-100г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/pirozhnoe-bellakt-assorted-75-100g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  pirozhnoeSTvorogomSVafleyBellakt50: {
    name: 'Пирожное с творогом с вафлей Беллакт 50г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/pirozhnoe-s-tvorogom-s-vafley-bellakt-50g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  tortBellakt200: {
    name: 'Торт Беллакт 200г флоу-пак',
    src: import.meta.env.BASE_URL + 'products/tort-bellakt-200g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  kremaTvorozhnyeBellaktAss200: {
    name: 'Крема творожные Беллакт в асс 200г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/krema-tvorozhnye-bellakt-assorted-200g.webp',
    source: 'Фото пользователя',
  },
  desertTvorozhnyyBellaktAss120: {
    name: 'Десерт творожный Беллакт в асс-те 120г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/desert-tvorozhnyy-bellakt-assorted-120g.webp',
    source: 'Фото пользователя',
  },
  kremaTvorozhnyeVenskiyZavtrakAss150: {
    name: 'Крема творожные Венский завтрак в асс. 150г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/krema-tvorozhnye-venskiy-zavtrak-assorted-150g.webp',
    source: 'Фото пользователя',
  },
  desertyTvorozhnyeVenskiyZavtrakAss150: {
    name: 'Десерты творожные Венский завтрак в асс 150г пл.ст.',
    src:
      import.meta.env.BASE_URL +
      'products/deserty-tvorozhnye-venskiy-zavtrak-assorted-150g.webp',
    source: 'Фото пользователя',
  },
  desertTvorozhnyyVenskiyZavtrakVzbitAss125: {
    name: 'Десерт творожный Венский завтрак взбит в асс 125г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/desert-tvorozhnyy-venskiy-zavtrak-vzbit-assorted-125g.webp',
    source: 'Фото пользователя',
  },
  pudingMinskayaMarkaAss160: {
    name: 'Пудинг Минская марка в асс 160г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/puding-minskaya-marka-assorted-160g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirMoyaAlenka40: {
    name: 'Сырок глазир Моя Аленка 40г',
    src:
      import.meta.env.BASE_URL + 'products/syrok-glazir-moya-alenka-40g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirLyubimayaKorovka40: {
    name: 'Сырок глазир Любимая Коровка 40г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-lyubimaya-korovka-40g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirKokosMindal40: {
    name: 'Сырок глазир кокос-миндаль 40г',
    src:
      import.meta.env.BASE_URL + 'products/syrok-glazir-kokos-mindal-40g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirSavushkinYubileynyy40: {
    name: 'Сырок глазир Савушкин Юбилейный 40г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-savushkin-yubileynyy-40g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirChizkeik40: {
    name: 'Сырок глазир Чизкейк 40г',
    src: import.meta.env.BASE_URL + 'products/syrok-glazir-chizkeik-40g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirMuraveynik40: {
    name: 'Сырок глазир Муравейник 40г',
    src: import.meta.env.BASE_URL + 'products/syrok-glazir-muraveynik-40g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirBrestLitovskKremBryule45: {
    name: 'Сырок глазир Брест Литовск крем-брюле 45г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-brest-litovsk-krem-bryule-45g.webp',
    source: 'Фото пользователя',
  },
  syrokBrestLitovskVanilKakao45: {
    name: 'Сырок глазир Брест Литовск ваниль 45г/Сырок Брест Литовск с какао 45г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-brest-litovsk-vanil-kakao-45g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirPlyushVanilKaramelnoyGlazuri45: {
    name: 'Сырок глазир Плюш ваниль в карамельной глазури 45г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-plyush-vanil-v-karamelnoy-glazuri-45g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirPlyushVanilnyy45: {
    name: 'Сырок глазир Плюш ванильный 45г',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-glazir-plyush-vanilnyy-45g.webp',
    source: 'Фото пользователя',
  },
  syrokGlazirPlyushKakao45: {
    name: 'Сырок глазир Плюш какао 45г',
    src:
      import.meta.env.BASE_URL + 'products/syrok-glazir-plyush-kakao-45g.webp',
    source: 'Фото пользователя',
  },
  syrokiGlazirovannyeAss1: {
    name: 'Сырки глазированные "Элитный, Белорусский, 1М Молочный, Минская марка, Молочная страна" в асс',
    src:
      import.meta.env.BASE_URL +
      'products/syroki-glazirovannye-assorted-1.webp',
    source: 'Фото пользователя',
  },
  syrokBelorusskiyVanilin: {
    name: 'Сырки глазированные "Элитный, Белорусский, 1М Молочный, Минская марка, Молочная страна" в асс',
    src:
      import.meta.env.BASE_URL + 'products/syrok-belorusskiy-s-vanilinom.webp',
    source: 'Фото пользователя',
  },
  syrokMulazTvorozhnyyDesertKaramel: {
    name: 'Сырки глазированные "Элитный, Белорусский, 1М Молочный, Минская марка, Молочная страна" в асс',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-mulaz-tvorozhnyy-desert-karamel.webp',
    source: 'Фото пользователя',
  },
  desertyTvorozhnye1MMolochnyyAss4550: {
    name: 'Десерты творожные 1М Молочный в асс 45-50г',
    src:
      import.meta.env.BASE_URL +
      'products/deserty-tvorozhnye-1m-molochnyy-assorted-45-50g.webp',
    source: 'Фото пользователя',
  },
  syrokiGlazirTimosha60: {
    name: 'Сырки глазир Тимоша в асс 60г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syroki-glazir-timosha-60g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  syrokiGlazirTvorozhkino60: {
    name: 'Сырки глазир Творожкино в асс 60г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syroki-glazir-tvorozhkino-60g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  pirozhnoeBiskvitKinderPingviMolochnyyLomtikFolga: {
    name: 'Пирожное бисквит Kinder Пингви/Молочный ломтик фольга',
    src:
      import.meta.env.BASE_URL +
      'products/pirozhnoe-biskvit-kinder-pingvi-molochnyy-lomtik-folga.webp',
    source: 'Фото пользователя',
  },
  produktTvorozhnyyDlyaZapekaniyaSladkiy1kgBellakt: {
    name: 'Продукт творожный для запекания сладкий 1кг ведро Беллакт',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-tvorozhnyy-dlya-zapekaniya-sladkiy-1kg-vedro-bellakt.webp',
    source: 'Фото пользователя',
  },
  tvorogMyagkiySlavyanskieTraditsii400: {
    name: 'Творог мягкий Славянские традиции 400г',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-myagkiy-slavyanskie-traditsii-400g.webp',
    source: 'Фото пользователя',
  },
  desertShokoladnayaKolbasaPlenka300: {
    name: 'Десерт шоколадная колбаса пленка 300г',
    src:
      import.meta.env.BASE_URL +
      'products/desert-shokoladnaya-kolbasa-plenka-300g.webp',
    source: 'Фото пользователя',
  },
  desertVizaviAss300: {
    name: 'Десерт Визави в асс 300г',
    src: import.meta.env.BASE_URL + 'products/desert-vizavi-assorted-300g.webp',
    source: 'Фото пользователя',
  },
  produktTvorozhnyyMinskayaMarkaSnezhekSMakom400: {
    name: 'Продукт творожный Минская марка Снежок с маком 400г в.уп',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-tvorozhnyy-minskaya-marka-snezhek-s-makom-400g.webp',
    source: 'Фото пользователя',
  },
  produktTvorozhnyyMolochnyeGorkiTropicheskiyMiks180: {
    name: 'Продукт творожный Молочные горки Тропический микс 180г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-tvorozhnyy-molochnye-gorki-tropicheskiy-miks-180g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  massaTvorSnovAss250: {
    name: 'Масса твор. Снов в асс. 250г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/massa-tvor-snov-assorted-250g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  massaTvorBellaktAss180TselUp: {
    name: 'Масса твор. Беллакт в асс 180г цел.уп',
    src:
      import.meta.env.BASE_URL +
      'products/massa-tvor-bellakt-assorted-180g-tsel-up.webp',
    source: 'Фото пользователя',
  },
  desertTvorozhnyyLyakhovichokLakomkaAss100200: {
    name: 'Десерт творожный Ляховичок Лакомка в асс 100-200г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/desert-tvorozhnyy-lyakhovichok-lakomka-assorted-100-200g-flow-pack.webp',
    source: 'Фото пользователя',
  },
  desertKartoshkaFlowPack: {
    name: 'Десерт Картошка флоу-пак',
    src: import.meta.env.BASE_URL + 'products/desert-kartoshka-flow-pack.webp',
    source: 'Фото пользователя',
  },
  syrokTvorBellaktSladkiyAss100Vanilin: {
    name: 'Сырок твор. Беллакт сладкий ванилин в асс 100г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-tvor-bellakt-sladkiy-ass-100g-vanilin.webp',
    source: 'Фото пользователя',
  },
  syrokTvorBellaktSladkiyAss100Mango: {
    name: 'Сырок твор. Беллакт сладкий манго в асс 100г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syrok-tvor-bellakt-sladkiy-ass-100g-mango.webp',
    source: 'Фото пользователя',
  },
  syrkiTvorMolochnayaStranaLyubimyyAss100: {
    name: 'Сырки твор. Молочная страна Любимый в асс 100г',
    src:
      import.meta.env.BASE_URL +
      'products/syrki-tvor-molochnaya-strana-lyubimyy-ass-100g.webp',
    source: 'Фото пользователя',
  },
  syrkiTvorozhnyeSavushkinAss100FlowPack1: {
    name: 'Сырки творожные Савушкин в асс 100г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syrki-tvorozhnye-savushkin-ass-100g-flow-pack-1.webp',
    source: 'Фото пользователя',
  },
  syrkiTvorozhnyeSavushkinAss100FlowPack2: {
    name: 'Сырки творожные Савушкин в асс 100г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/syrki-tvorozhnye-savushkin-ass-100g-flow-pack-2.webp',
    source: 'Фото пользователя',
  },
  yogurtBellaktAss400Plenka: {
    name: 'Йогурт Беллакт в асс 400г пленка',
    src:
      import.meta.env.BASE_URL + 'products/yogurt-bellakt-ass-400g-plenka.webp',
    source: 'Фото пользователя',
  },
  pastaDesertnayaBellaktChocoLocoAss250: {
    name: 'Паста десертная Беллакт ChocoLoco в асс 250г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/pasta-desertnaya-bellakt-chocoloco-ass-250g.webp',
    source: 'Фото пользователя',
  },
  zheleIzTvorozhnoySyvorotkiBellaktAss150: {
    name: 'Желе из творожной сыворотки Беллакт в асс 150г',
    src:
      import.meta.env.BASE_URL +
      'products/zhele-iz-tvorozhnoy-syvorotki-bellakt-ass-150g.webp',
    source: 'Фото пользователя',
  },
  venskiyZavtrak140PlSt: {
    name: 'Венский завтрак 140г пл.ст',
    src: import.meta.env.BASE_URL + 'products/venskiy-zavtrak-140g-pl-st.webp',
    source: 'Фото пользователя',
  },
  yoguruAss150PlSt: {
    name: 'Yoguru 150г в асс пл.ст',
    src: import.meta.env.BASE_URL + 'products/yoguru-ass-150g-pl-st.webp',
    source: 'Фото пользователя',
  },
  zheleSoVkusomAss150PlStGMSPro: {
    name: 'Желе со вкусом в асс 150г пл.ст ГМС Про',
    src:
      import.meta.env.BASE_URL +
      'products/zhele-so-vkusom-ass-150g-pl-st-gms-pro.webp',
    source: 'Фото пользователя',
  },
  kremaSTvorogomBuonissimoAss140180250: {
    name: 'Крема с творогом Buonissimo в асс 140-180-250г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/krema-s-tvorogom-buonissimo-ass-140-180-250g.webp',
    source: 'Фото пользователя',
  },
  pudingMolochnyyGrandDesertAss200230: {
    name: 'Пудинг молочный Гранд Десерт в асс 200-230г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/puding-molochnyy-grand-desert-ass-200-230g.webp',
    source: 'Фото пользователя',
  },
  produktYogurtnyyFruttisVkusnyyPereryv175: {
    name: 'Продукт йогуртный Fruttis Вкусный перерыв 175г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-yogurtnyy-fruttis-vkusnyy-pereryv-175g.webp',
    source: 'Фото пользователя',
  },
  produktYogurtnyyFruttisAss180PlSt: {
    name: 'Продукт йогуртный Fruttis в асс 180г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-yogurtnyy-fruttis-ass-180g-pl-st.webp',
    source: 'Фото пользователя',
  },
  produktYogurtnyyFruttisSlivochnoeLakomstvo5SuperEkstra8Ass115: {
    name: 'Продукт йогуртный Fruttis сливочное лакомство 5%/Супер-экстра 8% в асс 115г',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-yogurtnyy-fruttis-slivochnoe-lakomstvo-5-super-ekstra-8-ass-115g.webp',
    source: 'Фото пользователя',
  },
  pudingErmannErmigurtAss100PlSt: {
    name: 'Пудинг Эрманн Эрмигурт в асс 100г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/puding-ermann-ermigurt-ass-100g-pl-st.webp',
    source: 'Фото пользователя',
  },
  pudingErmannNezhnyyAss100PlSt: {
    name: 'Пудинг Эрманн Нежный в асс 100г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/puding-ermann-nezhnyy-ass-100g-pl-st.webp',
    source: 'Фото пользователя',
  },
  pudingMolochnyyChudoAss125PlSt: {
    name: 'Пудинг молочный Чудо в асс 125г пл.ст',
    src:
      import.meta.env.BASE_URL +
      'products/puding-molochnyy-chudo-ass-125g-pl-st.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoySavushkinLegkiyAss900PBut: {
    name: 'Йогурт питьевой Савушкин Легкий в асс 900г п.бут',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-savushkin-legkiy-ass-900g-p-but.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoySavushkinAss900But: {
    name: 'Йогурт питьевой Савушкин в асс 900г бут',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-savushkin-ass-900g-but.webp',
    source: 'Фото пользователя',
  },
  yogurtPitievoyTMSvezhieNovostiAss800: {
    name: 'Йогурт питьевой ТМ Свежие Новости в асс 800г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitievoy-tm-svezhie-novosti-ass-800g.webp',
    source: 'Фото пользователя',
  },
  molochnyyMirYogofit950But: {
    name: 'Молочный мир Йогофит 950г бут',
    src:
      import.meta.env.BASE_URL + 'products/molochnyy-mir-yogofit-950g-but.webp',
    source: 'Фото пользователя',
  },
  smetanaMolochnyeGorki300: {
    name: 'Сметана Молочные горки 300г пл.ст.',
    src:
      import.meta.env.BASE_URL + 'products/smetana-molochnye-gorki-300g.webp',
    source: 'Фото пользователя',
  },
  smetanaLyakhovichok350: {
    name: 'Сметана Ляховичок 350г пл ст',
    src: import.meta.env.BASE_URL + 'products/smetana-lyakhovichok-350g.webp',
    source: 'Фото пользователя',
  },
  smetanaYasBelous350: {
    name: 'Сметана Ясь Белоус 350г пл.ст.',
    src: import.meta.env.BASE_URL + 'products/smetana-yas-belous-350g.webp',
    source: 'Фото пользователя',
  },
  smetanaSlavyanskieTraditsii1MMolchnyMinskaya380: {
    name: 'Сметана Славянские традиции/1М Молочный/Минская марка 380г пл.ст.',
    src:
      import.meta.env.BASE_URL +
      'products/smetana-slavyanskie-traditsii-1m-minskaya-380g.webp',
    source: 'Фото пользователя',
  },
  lyakhovichok: {
    name: 'Сливки Ляховичок 10%/20% 250г',
    src: import.meta.env.BASE_URL + 'products/lyakhovichok-cream-250g.webp',
    source: 'Фото пользователя',
  },
  tvorogLyakhovichokRassypchatyy5700g: {
    name: 'Творог Ляховичок Рассыпчатый 5% 700г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-lyakhovichok-rassypchatyy-5-700g.webp',
    source: 'Фото пользователя',
  },
  tvorogLyakhovichokRassypchatyy5350g: {
    name: 'Творог Ляховичок рассыпчатый 5% 350г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-lyakhovichok-rassypchatyy-5-350g.webp',
    source: 'Фото пользователя',
  },
  tvorogLyakhovichokRassypchatyy2350g: {
    name: 'Творог Ляховичок рассыпчатый 2% 350г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-lyakhovichok-rassypchatyy-2-350g.webp',
    source: 'Фото пользователя',
  },
  tvorogLyakhovichok2200: {
    name: 'Творог Ляховичок 2% 200г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-lyakhovichok-2-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogLyakhovichok5200: {
    name: 'Творог Ляховичок 5% 200г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-lyakhovichok-5-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogLyakhovichok9200: {
    name: 'Творог Ляховичок 9% 200г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-lyakhovichok-9-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogLyakhovichok15200: {
    name: 'Творог Ляховичок 15% 200г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-lyakhovichok-15-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogKletskayaKrynachkaKlassicheskiyObezhir400: {
    name: 'Творог Клецкая крыначка Классический обезжир 400г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-kletskaya-krynachka-klassicheskiy-obezhir-400g.webp',
    source: 'Фото пользователя',
  },
  tvorogKletskayaKrynachkaKlassicheskiy9400: {
    name: 'Творог Клецкая крыначка Классический 9% 400г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-kletskaya-krynachka-klassicheskiy-9-400g.webp',
    source: 'Фото пользователя',
  },
  tvorogYasBelousKlassicheskiy5400: {
    name: 'Творог Ясь Белоус Классический 5% 400г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-yas-belous-klassicheskiy-5-400g.webp',
    source: 'Фото пользователя',
  },
  tvorogYasBelousKlassicheskiy5700: {
    name: 'Творог Ясь Белоус Классический 5% 700г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-yas-belous-klassicheskiy-5-700g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkinRassypchatyy5500: {
    name: 'Творог Савушкин рассыпчат 5% 500г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-savushkin-rassypchatyy-5-500g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkinRassypchat5700: {
    name: 'Творог Савушкин рассыпчат 5% 700г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-savushkin-rassypchat-5-700g.webp',
    source: 'Фото пользователя',
  },
  tvorogMolochnyeGorkiBezlaktoz5350: {
    name: 'Творог Молочные горки безлактоз 5% 350г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-molochnye-gorki-bezlaktoz-5-350g.webp',
    source: 'Фото пользователя',
  },
  tvorogMolochnyeGorki5180: {
    name: 'Творог Молочные горки 5% 180г пачка',
    src:
      import.meta.env.BASE_URL + 'products/tvorog-molochnye-gorki-5-180g.webp',
    source: 'Фото пользователя',
  },
  tvorog1MBezlaktoz5350: {
    name: 'Творог 1М безлактоз 5% 350г пакет',
    src: import.meta.env.BASE_URL + 'products/tvorog-1m-bezlaktoz-5-350g.webp',
    source: 'Фото пользователя',
  },
  tvorogBellakt5280: {
    name: 'Творог Беллакт 5% 280г шайба',
    src: import.meta.env.BASE_URL + 'products/tvorog-bellakt-5-280g.webp',
    source: 'Фото пользователя',
  },
  tvorogBellakt5180: {
    name: 'Творог Беллакт 5% 180г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-bellakt-5-180g.webp',
    source: 'Фото пользователя',
  },
  tvorogBellakt9180: {
    name: 'Творог Беллакт 9% 180г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-bellakt-9-180g.webp',
    source: 'Фото пользователя',
  },
  tvorogUdachnyyVybor361kg: {
    name: 'Творог Удачный выбор 3%/6% фас вес 1кг шайба',
    src:
      import.meta.env.BASE_URL + 'products/tvorog-udachnyy-vybor-3-6-1kg.webp',
    source: 'Фото пользователя',
  },
  tvorogSlavyanskieTraditsii59335: {
    name: 'Творог Славянские традиции 5%/9% 335г. шайба',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-slavyanskie-traditsii-5-9-335g.webp',
    source: 'Фото пользователя',
  },
  tvorogSlavyanskieTraditsii59355: {
    name: 'Творог Славянские традиции 5%/9% 355г шайба',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-slavyanskie-traditsii-5-9-355g.webp',
    source: 'Фото пользователя',
  },
  tvorogSlavyanskieTraditsii9375: {
    name: 'Творог Славянские традиции 9% 375г шайба',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-slavyanskie-traditsii-9-375g.webp',
    source: 'Фото пользователя',
  },
  tvorogOstromechevskieProstoryDomashniy91kg: {
    name: 'Творог Остромечевские просторы Домашний 9% вес 1кг шайба',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-ostromechevskie-prostory-domashniy-9-1kg.webp',
    source: 'Фото пользователя',
  },
  tvorogBrestLitovsk5300: {
    name: 'Творог Брест-Литовск 5% 300г шайба',
    src: import.meta.env.BASE_URL + 'products/tvorog-brest-litovsk-5-300g.webp',
    source: 'Фото пользователя',
  },
  tvorogBrestLitovsk9300: {
    name: 'Творог Брест-литовск 9% 300г шайба',
    src: import.meta.env.BASE_URL + 'products/tvorog-brest-litovsk-9-300g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkin1300: {
    name: 'Творог Савушкин 1% 300г шайба',
    src: import.meta.env.BASE_URL + 'products/tvorog-savushkin-1-300g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkin2180: {
    name: 'Творог Савушкин 2% 180г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-savushkin-2-180g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkin5180: {
    name: 'Творог Савушкин 5% 180г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-savushkin-5-180g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkin9180: {
    name: 'Творог Савушкин 9% 180г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-savushkin-9-180g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkin5180Klinok: {
    name: 'Творог Савушкин 5% 180г клинок',
    src:
      import.meta.env.BASE_URL + 'products/tvorog-savushkin-5-180g-klinok.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkin9180Klinok: {
    name: 'Творог Савушкин 9% 180г клинок',
    src:
      import.meta.env.BASE_URL + 'products/tvorog-savushkin-9-180g-klinok.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkin5300: {
    name: 'Творог Савушкин 5% 300г шайба',
    src: import.meta.env.BASE_URL + 'products/tvorog-savushkin-5-300g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkin9300: {
    name: 'Творог Савушкин 9% 300г шайба',
    src: import.meta.env.BASE_URL + 'products/tvorog-savushkin-9-300g.webp',
    source: 'Фото пользователя',
  },
  tvorogSvezhiyeNovosti7220: {
    name: 'Творог ТМ Свежие новости 7% 220г клинок',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-svezhiye-novosti-7-220g-klinok.webp',
    source: 'Фото пользователя',
  },
  tvorogSnov12250: {
    name: 'Творог Снов 12% 250г линкавер',
    src: import.meta.env.BASE_URL + 'products/tvorog-snov-12-250g.webp',
    source: 'Фото пользователя',
  },
  tvorogYasBelous4Flow200: {
    name: 'Творог Ясь Белоус 4% 200г флоу-пак',
    src:
      import.meta.env.BASE_URL + 'products/tvorog-yas-belous-4-200g-flow.webp',
    source: 'Фото пользователя',
  },
  tvorogZdravushka59Flow200: {
    name: 'Творог Здравушка 5%/9% 200г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-zdravushka-5-9-200g-flow.webp',
    source: 'Фото пользователя',
  },
  tvorogComplimilk6200: {
    name: 'Творог Complimilk 6% 200г пачка',
    src: import.meta.env.BASE_URL + 'products/tvorog-complimilk-6-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogMinskayaMarkaTraditsionny2180: {
    name: 'Творог Минская марка Традиционный 2% 180г пачка',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-minskaya-marka-traditsionny-2-180g.webp',
    source: 'Фото пользователя',
  },
  tvorogMinskayaMarkaTraditsionny5180: {
    name: 'Творог Минская марка Традиционный 5% 180г пачка',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-minskaya-marka-traditsionny-5-180g.webp',
    source: 'Фото пользователя',
  },
  tvorogMinskayaMarkaTraditsionny9180: {
    name: 'Творог Минская марка Традиционный 9% 180г пачка',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-minskaya-marka-traditsionny-9-180g.webp',
    source: 'Фото пользователя',
  },
  tvorogBabushkinaKrinka1200: {
    name: 'Творог Бабушкина крынка 1% 200г пачка',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-babushkina-krinka-1-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogBabushkinaKrinka5200: {
    name: 'Творог Бабушкина крынка 5% 200г пачка',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-babushkina-krinka-5-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogBabushkinaKrinka7200: {
    name: 'Творог Бабушкина крынка 7% 200г пачка',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-babushkina-krinka-7-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogBabushkinaKrinka10200: {
    name: 'Творог Бабушкина крынка 10% 200г пачка',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-babushkina-krinka-10-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogCreamNuvo95200: {
    name: 'Творог Cream Nuvo 9%/5% 200г пл.конт.',
    src: import.meta.env.BASE_URL + 'products/tvorog-cream-nuvo-9-5-200g.webp',
    source: 'Фото пользователя',
  },
  tvorogCreamNuvo95380: {
    name: 'Творог Cream Nuvo 9%/5% 380г пл.конт.',
    src: import.meta.env.BASE_URL + 'products/tvorog-cream-nuvo-9-5-380g.webp',
    source: 'Фото пользователя',
  },
  tvorogMolochnayaStranaDomashniyZerneny4400: {
    name: 'Творог Молочная страна Домашний зернен 4% 400г контейнер',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-molochnaya-strana-domashniy-zerneny-4-400g.webp',
    source: 'Фото пользователя',
  },
  tvorogMolochnayaStranaDomashniyZerneny4500: {
    name: 'Творог Молочная страна Домашний зернен 4% 500г ведро',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-molochnaya-strana-domashniy-zerneny-4-500g.webp',
    source: 'Фото пользователя',
  },
  tvorogSlavyanskieTraditsiiRassypchat2: {
    name: 'Творог Славянские традиции рассыпчат 2% 350г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-slavyanskie-traditsii-rassypchat-2-350g.webp',
    source: 'Фото пользователя',
  },
  tvorogSlavyanskieTraditsiiRassypchat5: {
    name: 'Творог Славянские традиции рассыпчат 5% 350г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-slavyanskie-traditsii-rassypchat-5-350g.webp',
    source: 'Фото пользователя',
  },
  tvorogMinskayaMarkaRassypchat9350: {
    name: 'Творог Минская марка рассыпчат 9% 350г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-minskaya-marka-rassypchat-9-350g.webp',
    source: 'Фото пользователя',
  },
  tvorogMinskayaMarkaRassypchat5350: {
    name: 'Творог Минская марка рассыпчат 5% 350г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-minskaya-marka-rassypchat-5-350g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkinRassypchat5350: {
    name: 'Творог Савушкин рассыпчат 5% 350г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-savushkin-rassypchat-5-350g.webp',
    source: 'Фото пользователя',
  },
  tvorogSavushkinRassypchat9350: {
    name: 'Творог Савушкин рассыпчат 9% 350г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-savushkin-rassypchat-9-350g.webp',
    source: 'Фото пользователя',
  },
  milkLyakhovichok1l: {
    name: 'Молоко Ляховичок 1л',
    src: import.meta.env.BASE_URL + 'products/milk-lyakhovichok-1l.webp',
    source: 'Фото пользователя',
  },
  milkSnovskoe1l: {
    name: 'Молоко Сновское 1л',
    src: import.meta.env.BASE_URL + 'products/milk-snovskoe-1l.webp',
    source: 'Фото пользователя',
  },
  milkMinskayaMarka1l: {
    name: 'Молоко Минская марка 1л',
    src: import.meta.env.BASE_URL + 'products/milk-minskaya-marka-1l.webp',
    source: 'Фото пользователя',
  },
  milkMolochnyyMir095: {
    name: 'Молоко Молочный мир 0.95л',
    src: import.meta.env.BASE_URL + 'products/milk-molochnyy-mir-0-95l.webp',
    source: 'Фото пользователя',
  },
  milkBabushkinaKrynka09: {
    name: 'Молоко Бабушкина крынка 0.9л',
    src: import.meta.env.BASE_URL + 'products/milk-babushkina-krynka-0-9l.webp',
    source: 'Фото пользователя',
  },
  milkBabushkinaKrynka1lTpak: {
    name: 'Молоко Бабушкина крынка 1л т-пак',
    src:
      import.meta.env.BASE_URL + 'products/milk-babushkina-krynka-1l-tpak.webp',
    source: 'Фото пользователя',
  },
  wheyBabushkinaKrynkaComplimilk1l: {
    name: 'Сыворотка молочная Бабушкина крныка/Complimilk 1л пленка',
    src:
      import.meta.env.BASE_URL +
      'products/whey-babushkina-krynka-complimilk-1l.webp',
    source: 'Фото пользователя',
  },
  wheyTopFreshJuice500: {
    name: 'ТОП ФРЕШ сыворочный с соком 500г бут',
    src: import.meta.env.BASE_URL + 'products/whey-top-fresh-juice-500g.webp',
    source: 'Фото пользователя',
  },
  wheySavushkinSvezhest850: {
    name: 'Сыворочный Савушкин Свежесть 850г бут',
    src:
      import.meta.env.BASE_URL + 'products/whey-savushkin-svezhest-850g.webp',
    source: 'Фото пользователя',
  },
  milkMolochnyyMir1lTba: {
    name: 'Молоко Молочный мир 1л ТБА',
    src: import.meta.env.BASE_URL + 'products/milk-molochnyy-mir-1l-tba.webp',
    source: 'Фото пользователя',
  },
  milkMinskayaMarka15l: {
    name: 'Молоко Минская марка 1.5л',
    src: import.meta.env.BASE_URL + 'products/milk-minskaya-marka-1-5l.webp',
    source: 'Фото пользователя',
  },
  minskayaMarkaMilk15: {
    name: 'Молоко Минская марка 1.5л',
    src: import.meta.env.BASE_URL + 'products/minskaya-marka-milk-1-5l.webp',
    source: 'Фото пользователя',
  },
  slavyanskieTraditsiiMilk15: {
    name: 'Молоко Славянские традиции 1.5л',
    src:
      import.meta.env.BASE_URL +
      'products/slavyanskie-traditsii-milk-1-5l.webp',
    source: 'Фото пользователя',
  },
  milkMozhno093: {
    name: 'Молоко МОЖНО 0.93л',
    src: import.meta.env.BASE_URL + 'products/milk-mozhno-0-93l.webp',
    source: 'Фото пользователя',
  },
  milkZdravushkaBaked093: {
    name: 'Молоко Здравушка топленое 0.93л',
    src: import.meta.env.BASE_URL + 'products/milk-zdravushka-baked-0-93l.webp',
    source: 'Фото пользователя',
  },
  milkBellakt19: {
    name: 'Молоко Беллакт 1.9л',
    src: import.meta.env.BASE_URL + 'products/milk-bellakt-1-9l.webp',
    source: 'Фото пользователя',
  },
  milkMolochnyyMir145: {
    name: 'Молоко Молочный мир 1.45л',
    src: import.meta.env.BASE_URL + 'products/milk-molochnyy-mir-1-45l.webp',
    source: 'Фото пользователя',
  },
  plantoBarista1lTba: {
    name: 'Planto Barista 1л ТБА',
    src: import.meta.env.BASE_URL + 'products/planto-barista-1l-tba.webp',
    source: 'Фото пользователя',
  },
  nemoloko1lTba: {
    name: 'Nemoloko 1л ТБА',
    src: import.meta.env.BASE_URL + 'products/nemoloko-1l-tba.webp',
    source: 'Фото пользователя',
  },
  milkBellakt400: {
    name: 'Молоко Беллакт 400г',
    src: import.meta.env.BASE_URL + 'products/milk-bellakt-400g.webp',
    source: 'Фото пользователя',
  },
  udachnyyVyborCream400: {
    name: 'Сливки Удачный выбор 400г',
    src: import.meta.env.BASE_URL + 'products/udachnyy-vybor-cream-400g.webp',
    source: 'Фото пользователя',
  },
  milkFilmAssorted: {
    name: 'Молоко в пленке различной жирности',
    src: import.meta.env.BASE_URL + 'products/milk-film-assorted.webp',
    source: 'Фото пользователя',
  },
  kefirFilmAssorted: {
    name: 'Кефир/Продукт кефирный в пленке',
    src: import.meta.env.BASE_URL + 'products/kefir-film-assorted.webp',
    source: 'Фото пользователя',
  },
  kefirLesnyeYagody25: {
    name: 'Кефир Лесные ягоды 2.5% 500г',
    src: import.meta.env.BASE_URL + 'products/kefir-lesnye-yagody-25-500g.webp',
    source: 'Фото пользователя',
  },
  kefirBellaktGrandAiran220: {
    name: 'Беллакт Гранд Айранд 220г пл.ст.',
    src:
      import.meta.env.BASE_URL + 'products/kefir-bellakt-grand-airan-220g.webp',
    source: 'Фото пользователя',
  },
  kefirBellakt900: {
    name: 'Кефир Беллакт 900г бут',
    src: import.meta.env.BASE_URL + 'products/kefir-bellakt-900g.webp',
    source: 'Фото пользователя',
  },
  kefirMolochnyeGorkiTairan220: {
    name: 'Молочные горки Тайран 220г пл.ст.',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-molochnye-gorki-tairan-220g.webp',
    source: 'Фото пользователя',
  },
  kefirSavushkin415: {
    name: 'Кефир Савушкин 415г бут',
    src: import.meta.env.BASE_URL + 'products/kefir-savushkin-415g.webp',
    source: 'Фото пользователя',
  },
  kefirSavushkin950: {
    name: 'Кефир Савушкин 950г бут',
    src: import.meta.env.BASE_URL + 'products/kefir-savushkin-950g.webp',
    source: 'Фото пользователя',
  },
  kefirSavushkinCocoa750: {
    name: 'Савушкин с какао 750г',
    src: import.meta.env.BASE_URL + 'products/kefir-savushkin-cocoa-750g.webp',
    source: 'Фото пользователя',
  },
  ryazhenkaSavushkin415: {
    name: 'Ряженка Савушкин 415г бут',
    src: import.meta.env.BASE_URL + 'products/ryazhenka-savushkin-415g.webp',
    source: 'Фото пользователя',
  },
  ryazhenkaSavushkin950: {
    name: 'Ряженка Савушкин 950г бут',
    src: import.meta.env.BASE_URL + 'products/ryazhenka-savushkin-950g.webp',
    source: 'Фото пользователя',
  },
  ryazhenkaZakvaskaAgrokombinatSnov500: {
    name: 'Ряженка/закваска Агрокомбинат Снов 500г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/ryazhenka-zakvaska-agrokombinat-snov-500g.webp',
    source: 'Фото пользователя',
  },
  kefirProstokvashaSlavyanskie380: {
    name: 'Простокваша Славянские Традиции 380г ст',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-prostokvasha-slavyanskie-380g.webp',
    source: 'Фото пользователя',
  },
  kefirRyazhenkaSlavyanskie380: {
    name: 'Ряженка Славянские традиции 380г ст',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-ryazhenka-slavyanskie-380g.webp',
    source: 'Фото пользователя',
  },
  kefirRyazhenkaMinskaya500: {
    name: 'Ряженка Минская марка 500г пюр-пак',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-ryazhenka-minskaya-marka-500g.webp',
    source: 'Фото пользователя',
  },
  kefirRogachevProtein210: {
    name: 'Протеиновый коктейль Рогачевъ 210г ТБА',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-rogachev-protein-cocktail-210g.webp',
    source: 'Фото пользователя',
  },
  kefirExponenta: {
    name: 'Напиток Exponenta пюр-пак',
    src: import.meta.env.BASE_URL + 'products/kefir-exponenta-drink.webp',
    source: 'Фото пользователя',
  },
  kefirExponentaNormPro250: {
    name: 'Напиток Экспонента НОРМ-ПРО 250г бут',
    src:
      import.meta.env.BASE_URL + 'products/kefir-exponenta-norm-pro-250g.webp',
    source: 'Фото пользователя',
  },
  kefirExponentaExpotonik500: {
    name: 'EXPONENTA Экспотоник 500мл бут',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-exponenta-expotonik-500ml.webp',
    source: 'Фото пользователя',
  },
  kefirSlavyanskieTraditsii900: {
    name: 'Кефир Славянские традиции 900мл бут',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-slavyanskie-traditsii-900ml.webp',
    source: 'Фото пользователя',
  },
  kefirMinskayaMarka900: {
    name: 'Кефир Минская марка 900мл бут',
    src: import.meta.env.BASE_URL + 'products/kefir-minskaya-marka-900ml.webp',
    source: 'Фото пользователя',
  },
  kefirMinskayaMarka05Tpak: {
    name: 'Кефир Минская марка 0.5л т-пак',
    src:
      import.meta.env.BASE_URL + 'products/kefir-minskaya-marka-05-tpak.webp',
    source: 'Фото пользователя',
  },
  kefirBioFit480: {
    name: 'БиоФит 480г бут',
    src: import.meta.env.BASE_URL + 'products/kefir-biofit-480g.webp',
    source: 'Фото пользователя',
  },
  kefirBioFit930: {
    name: 'БиоФит кефирный 930г бут',
    src: import.meta.env.BASE_URL + 'products/kefir-biofit-930g.webp',
    source: 'Фото пользователя',
  },
  kefirSvezhiyeNovosti900: {
    name: 'Кефир Свежие новости 900г бут',
    src: import.meta.env.BASE_URL + 'products/kefir-svezhiye-novosti-900g.webp',
    source: 'Фото пользователя',
  },
  kefirBabushkinaKrynka900: {
    name: 'Кефир Бабушкина крынка 900г бут',
    src:
      import.meta.env.BASE_URL + 'products/kefir-babushkina-krynka-900g.webp',
    source: 'Фото пользователя',
  },
  kefirTeosPro: {
    name: 'TEOS PRO',
    src: import.meta.env.BASE_URL + 'products/kefir-teos-pro.webp',
    source: 'Фото пользователя',
  },
  kefirTeosPro250: {
    name: 'TEOS PRO 250г бут',
    src: import.meta.env.BASE_URL + 'products/kefir-teos-pro-250g.webp',
    source: 'Фото пользователя',
  },
  kefirTopPower: {
    name: 'ТОП POWER',
    src: import.meta.env.BASE_URL + 'products/kefir-top-power.webp',
    source: 'Фото пользователя',
  },
  kefirMilkCocktailTop330450: {
    name: 'Коктейль молочный ТМ ТОП, ШЕЙК, ПАУЭР, КАФЕ, КУЛ, МИСТЕРИ 330-450г бут',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-milk-cocktail-top-330-450g.webp',
    source: 'Фото пользователя',
  },
  kefirBionapitokAktivl500: {
    name: 'Бионапиток Активил 500г бут',
    src:
      import.meta.env.BASE_URL + 'products/kefir-bionapitok-aktivl-500g.webp',
    source: 'Фото пользователя',
  },
  kefirZdravushkaBio930: {
    name: 'Биокефир Здравушка 930г бут',
    src: import.meta.env.BASE_URL + 'products/kefir-zdravushka-bio-930g.webp',
    source: 'Фото пользователя',
  },
  kefirMozhno930: {
    name: 'Кефир МОЖНО 930г бут',
    src: import.meta.env.BASE_URL + 'products/kefir-mozhno-930g.webp',
    source: 'Фото пользователя',
  },
  kefirMolochnyyMirBifitat500: {
    name: 'Молочный мир Бифитат 500г бут',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-molochnyy-mir-bifitat-500g.webp',
    source: 'Фото пользователя',
  },
  kefirMolochnyyMirDarAyran500: {
    name: 'Молочный мир ДарАйран 500г бут',
    src:
      import.meta.env.BASE_URL +
      'products/kefir-molochnyy-mir-darayran-500g.webp',
    source: 'Фото пользователя',
  },
  rogachev: {
    name: 'Сливки Рогачевъ 10%-20% 500мл',
    src: import.meta.env.BASE_URL + 'products/rogachev-cream-500ml.webp',
    source: 'Фото пользователя',
  },
  minskayaMarka: {
    name: 'Сливки Минская марка 500г',
    src: import.meta.env.BASE_URL + 'products/minskaya-marka-cream-500g.webp',
    source: 'Фото пользователя',
  },
  minskayaMarka200: {
    name: 'Сливки Минская марка 10-20% 200мл',
    src: import.meta.env.BASE_URL + 'products/minskaya-marka-cream-200ml.webp',
    source: 'Фото пользователя',
  },
  minskayaMarkaKrem33: {
    name: 'Крем сливочный Минская марка 33%',
    src: import.meta.env.BASE_URL + 'products/minskaya-marka-krem-33.webp',
    source: 'Фото пользователя',
  },
  prostokvashino: {
    name: 'Сливки Простоквашино 10-20% 200г',
    src: import.meta.env.BASE_URL + 'products/prostokvashino-cream-200g.webp',
    source: 'Фото пользователя',
  },
  rogachev200: {
    name: 'Сливки Рогачевъ 10-20% 200г',
    src: import.meta.env.BASE_URL + 'products/rogachev-cream-200g.webp',
    source: 'Фото пользователя',
  },
  bellakt: {
    name: 'Сливки Беллакт 10-20% 200г',
    src: import.meta.env.BASE_URL + 'products/bellakt-cream-200g.webp',
    source: 'Фото пользователя',
  },
  bellaktWhippingCream33: {
    name: 'Крем для взбивания Беллакт 33% 200г',
    src: import.meta.env.BASE_URL + 'products/bellakt-whipping-cream-33.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeRogachev: {
    name: 'Молоко сгущ. 8.5% Рогачевъ',
    src: import.meta.env.BASE_URL + 'products/condensed-milk-rogachev-8-5.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeGlubokoe: {
    name: 'Молоко сгущ. 8.5% Глубокое',
    src: import.meta.env.BASE_URL + 'products/condensed-milk-glubokoe-8-5.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeGlubokoe85: {
    name: 'Сгущ. молоко 8.5% Глубокое',
    src: import.meta.env.BASE_URL + 'products/sgushchennoe-glubokoe-8-5.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeRogachev85: {
    name: 'Сгущ. молоко 8.5% Рогачевъ',
    src: import.meta.env.BASE_URL + 'products/sgushchennoe-rogachev-8-5.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeLakomka: {
    name: 'Сгущ. молоко вар. Лакомка',
    src: import.meta.env.BASE_URL + 'products/condensed-milk-lakomka.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeEgorka: {
    name: 'Сгущ. молоко вар. Егорка',
    src: import.meta.env.BASE_URL + 'products/condensed-milk-egorka.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeKakaoRogachev: {
    name: 'Молоко сгущ. с какао Рогачев',
    src:
      import.meta.env.BASE_URL + 'products/condensed-milk-cocoa-rogachev.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeKakaoGlubokoe: {
    name: 'Молоко сгущ. с какао Глубокое',
    src:
      import.meta.env.BASE_URL + 'products/condensed-milk-cocoa-glubokoe.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeGlubokoe5: {
    name: 'Молоко сгущ. 5% Глубокое',
    src: import.meta.env.BASE_URL + 'products/sgushchennoe-glubokoe-5.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeGlubokoeStavney: {
    name: 'Молоко сгущ. с ставней Глубокое',
    src:
      import.meta.env.BASE_URL + 'products/sgushchennoe-glubokoe-stavney.webp',
    source: 'Фото пользователя',
  },
  sgushchennoeGlubokoeFructose: {
    name: 'Молоко сгущ с фруктозой Глубокое',
    src:
      import.meta.env.BASE_URL + 'products/sgushchennoe-glubokoe-fructose.webp',
    source: 'Фото пользователя',
  },
  milkConcentratedGlubokoe86: {
    name: 'Молоко конц. 8.6% Глубокое',
    src:
      import.meta.env.BASE_URL + 'products/milk-concentrated-glubokoe-8-6.webp',
    source: 'Фото пользователя',
  },
  creamCondensedGlubokoe: {
    name: 'Сливки сгущ. Глубокое',
    src: import.meta.env.BASE_URL + 'products/cream-condensed-glubokoe.webp',
    source: 'Фото пользователя',
  },
  creamCondensedRogachev: {
    name: 'Сливки сгущ. Рогачевъ',
    src: import.meta.env.BASE_URL + 'products/cream-condensed-rogachev.webp',
    source: 'Фото пользователя',
  },
  minskayaMarkaMilk500: {
    name: 'Молоко минская марка 500мл',
    src: import.meta.env.BASE_URL + 'products/minskaya-marka-milk-500ml.webp',
    source: 'Фото пользователя',
  },
  minskayaMarkaMilk09: {
    name: 'Молоко Минская марка 0.9л',
    src: import.meta.env.BASE_URL + 'products/minskaya-marka-milk-0-9l.webp',
    source: 'Фото пользователя',
  },
  slavyanskieTraditsiiMilk09: {
    name: 'Молоко Славянские традиции 0.9л',
    src:
      import.meta.env.BASE_URL +
      'products/slavyanskie-traditsii-milk-0-9l.webp',
    source: 'Фото пользователя',
  },
  milkBakedSlavyanskieTraditsii500: {
    name: 'Молоко топленое Славянские традиции 500мл',
    src:
      import.meta.env.BASE_URL +
      'products/milk-baked-slavyanskie-traditsii-500ml.webp',
    source: 'Фото пользователя',
  },
  milkBakedMolochnyyMir500: {
    name: 'Молоко топленое Молочный мир 500мл',
    src:
      import.meta.env.BASE_URL + 'products/milk-baked-molochnyy-mir-500ml.webp',
    source: 'Фото пользователя',
  },
  milkDepi250: {
    name: 'Молоко Депи 250мл',
    src: import.meta.env.BASE_URL + 'products/milk-depi-250ml.webp',
    source: 'Фото пользователя',
  },
  milkBabushkinaKrynka200: {
    name: 'Молоко Бабушкина крынка 200мл',
    src:
      import.meta.env.BASE_URL + 'products/milk-babushkina-krynka-200ml.webp',
    source: 'Фото пользователя',
  },
  milkRogachev200ml: {
    name: 'Молоко Рогачевъ 200мл',
    src: import.meta.env.BASE_URL + 'products/milk-rogachev-200ml.webp',
    source: 'Фото пользователя',
  },
  milkBellakt200ml: {
    name: 'Молоко Беллакт 200мл',
    src: import.meta.env.BASE_URL + 'products/milk-bellakt-200ml.webp',
    source: 'Фото пользователя',
  },
  milkBellakt900mlBottle: {
    name: 'Молоко Беллакт 900мл',
    src: import.meta.env.BASE_URL + 'products/milk-bellakt-900ml-bottle.webp',
    source: 'Фото пользователя',
  },
  milkGoatBellakt200ml: {
    name: 'Молоко козье Беллакт 200мл',
    src: import.meta.env.BASE_URL + 'products/milk-goat-bellakt-200ml.webp',
    source: 'Фото пользователя',
  },
  molochnyyMirAssorti280: {
    name: 'Молочный мир асс. 280г бут',
    src: import.meta.env.BASE_URL + 'products/molochnyy-mir-assorti-280g.webp',
    source: 'Фото пользователя',
  },
  chudoKokteylMol200: {
    name: 'Чудо коктейль мол 200мл',
    src: import.meta.env.BASE_URL + 'products/chudo-kokteyl-mol-200ml.webp',
    source: 'Фото пользователя',
  },
  chudoKokteylMol960: {
    name: 'Чудо коктейль мол 960г',
    src: import.meta.env.BASE_URL + 'products/chudo-kokteyl-mol-960g.webp',
    source: 'Фото пользователя',
  },
  milkSavushkin1lTBrik: {
    name: 'Молоко Савушкин 1л т-брик',
    src: import.meta.env.BASE_URL + 'products/milk-savushkin-1l-t-brik.webp',
    source: 'Фото пользователя',
  },
  milkSavushkin1lBottle: {
    name: 'Молоко Савушкин 1л бут',
    src: import.meta.env.BASE_URL + 'products/milk-savushkin-1l-bottle.webp',
    source: 'Фото пользователя',
  },
  milkZdravushka093: {
    name: 'Молоко Здравушка 0.93л',
    src: import.meta.env.BASE_URL + 'products/milk-zdravushka-0-93l.webp',
    source: 'Фото пользователя',
  },
  milkOstromechevskieProstory1l: {
    name: 'Молоко Остромечевские просторы 1л',
    src:
      import.meta.env.BASE_URL +
      'products/milk-ostromechevskie-prostory-1l.webp',
    source: 'Фото пользователя',
  },
  milkPostavyGorodok1l: {
    name: 'Молоко Поставы городок 1л',
    src: import.meta.env.BASE_URL + 'products/milk-postavy-gorodok-1l.webp',
    source: 'Фото пользователя',
  },
  milkYasBelous1lTba: {
    name: 'Молоко Ясь Белоус 1л ТБА',
    src: import.meta.env.BASE_URL + 'products/milk-yas-belous-1l-tba.webp',
    source: 'Фото пользователя',
  },
  milkMozhno1lTba: {
    name: 'Молоко Можно 1л ТБА',
    src: import.meta.env.BASE_URL + 'products/milk-mozhno-1l-tba.webp',
    source: 'Фото пользователя',
  },
  kashaMolochnayaBellakt3PlSt150g: {
    name: 'Каша молочная Беллакт 3% 150г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/kasha-molochnaya-bellakt-3-150g-pl-st.webp',
    source: 'Фото пользователя',
  },
  kashaMolochnayaBellaktAss207gTPak: {
    name: 'Каша молочная Беллакт в асс 207г т/пак',
    src:
      import.meta.env.BASE_URL +
      'products/kasha-molochnaya-bellakt-ass-207g-t-pak.webp',
    source: 'Фото пользователя',
  },
  kashaFrutonyaAss200mlTPak: {
    name: 'Каша (молочная, йогуртная) ФрутоНяня в асс 200мл т/пак',
    src:
      import.meta.env.BASE_URL + 'products/kasha-frutonya-ass-200ml-t-pak.webp',
    source: 'Фото пользователя',
  },
  kashaAgushaAssDP190200mlTba: {
    name: 'Каша Агуша в асс д/п 190-200мл ТБА',
    src:
      import.meta.env.BASE_URL +
      'products/kasha-agusha-ass-dp-190-200ml-tba.webp',
    source: 'Фото пользователя',
  },
  kefirAssortedTba1: {
    name: 'Кефиры в асс ТБА',
    src: import.meta.env.BASE_URL + 'products/kefir-assorted-tba-1.webp',
    source: 'Фото пользователя',
  },
  kefirAssortedTba2: {
    name: 'Кефиры в асс ТБА',
    src: import.meta.env.BASE_URL + 'products/kefir-assorted-tba-2.webp',
    source: 'Фото пользователя',
  },
  kokteylMolochnyyRastishkaAss2DP210gTPak: {
    name: 'Коктейль молочный Растишка в асс 2% д/п 210г т/пак',
    src:
      import.meta.env.BASE_URL +
      'products/kokteyl-molochnyy-rastishka-ass-2-dp-210g-t-pak.webp',
    source: 'Фото пользователя',
  },
  kokteylMolochnyyAss210gTba1: {
    name: 'Коктейли молочные 210г ТБА',
    src:
      import.meta.env.BASE_URL +
      'products/kokteyl-molochnyy-ass-210g-tba-1.webp',
    source: 'Фото пользователя',
  },
  kokteylMolochnyyAss210gTba2: {
    name: 'Коктейли молочные 210г ТБА',
    src:
      import.meta.env.BASE_URL +
      'products/kokteyl-molochnyy-ass-210g-tba-2.webp',
    source: 'Фото пользователя',
  },
  kokteylMolochnyyFrutonyaAss200mlTPak: {
    name: 'Коктейль молочный ФрутоНяня в асс 200мл т/пак',
    src:
      import.meta.env.BASE_URL +
      'products/kokteyl-molochnyy-frutonya-ass-200ml-t-pak.webp',
    source: 'Фото пользователя',
  },
  produktKmAktimunoKidsAss95gPBut: {
    name: 'Продукт к/м Актимуно Кидс в асс 95г п/бут',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-km-aktimuno-kids-ass-95g-p-but.webp',
    source: 'Фото пользователя',
  },
  bifidoproduktBifidinAss200gPlSt: {
    name: 'Бифидопродукт Бифидин в асс 200г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/bifidoprodukt-bifidin-ass-200g-pl-st.webp',
    source: 'Фото пользователя',
  },
  produktKmBellaktBiolaktAssDP210g: {
    name: 'Продукт к/м Беллакт Биолакт в асс д/п 210г',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-km-bellakt-biolakt-ass-dp-210g.webp',
    source: 'Фото пользователя',
  },
  yogurtPitevoyRastishka90190gPBut: {
    name: 'Йогурт питьевой Растишка 90/190г п/бут',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-pitevoy-rastishka-90-190g-p-but.webp',
    source: 'Фото пользователя',
  },
  yogurtBellaktAssDP210gTba: {
    name: 'Йогурт Беллакт в асс д/п 210г ТБА',
    src:
      import.meta.env.BASE_URL + 'products/yogurt-bellakt-ass-dp-210g-tba.webp',
    source: 'Фото пользователя',
  },
  yogurtTvorozhkiBellaktDlyaDeteyPlSt100g: {
    name: 'Йогурты/творожки Беллакт для детей пл.ст. 100г',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-tvorozhki-bellakt-dlya-detey-pl-st-100g.webp',
    source: 'Фото пользователя',
  },
  tvorogRogachevOt6MesyatsevDo3Let100g: {
    name: 'Творог Рогачевъ от 6 месяцев до 3 лет 100г',
    src:
      import.meta.env.BASE_URL +
      'products/tvorog-rogachev-ot-6-mesyatsev-do-3-let-100g.webp',
    source: 'Фото пользователя',
  },
  yogurtRastishkaAss70gPlSt: {
    name: 'Йогурт Растишка 70г пл.ст.',
    src:
      import.meta.env.BASE_URL + 'products/yogurt-rastishka-ass-70g-pl-st.webp',
    source: 'Фото пользователя',
  },
  yogurtRastishkaAss115116gPlSt: {
    name: 'Йогурт Растишка 115-116г пл.ст.',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-rastishka-ass-115-116g-pl-st.webp',
    source: 'Фото пользователя',
  },
  desertFrutonyaFrutoKidsAss90g: {
    name: 'Десерт ФрутоНяня/ФрутоKids в асс 90г',
    src:
      import.meta.env.BASE_URL +
      'products/desert-frutonya-frutokids-ass-90g.webp',
    source: 'Фото пользователя',
  },
  pureFixikiMashaMedved85gDoyPak: {
    name: 'Пюре Фиксики/Маша и Медведь 85г дой-пак',
    src:
      import.meta.env.BASE_URL +
      'products/pure-fixiki-masha-i-medved-85g-doy-pak.webp',
    source: 'Фото пользователя',
  },
  yogurtBabushkinaKrinkaAssDP300gPBut: {
    name: 'Йогурт Бабушкина крынка в асс д/п 300г п/бут',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-babushkina-krinka-ass-dp-300g-p-but.webp',
    source: 'Фото пользователя',
  },
  cheeseBelovezhskieChaynayaRozaMalinaProsekko200: {
    name: 'Сыр Беловежские сыры Чайная Роза с малиной и ароматом просекко 45% 200г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-belovezhskie-chaynaya-roza-malina-prosekko-200g.webp',
    source:
      'https://green-dostavka.by/product/syr-chajnaya-roza-s-malinoj-i-aromatom-prosekko-fas-45percent-200-g-1612824',
  },
  cheeseYasBelousTilzitsky200: {
    name: 'Сыр Тильзитский 45% фас 200 г ТМ Ясь Белоус',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-yas-belous-tilzitsky-200g.webp',
    source:
      'https://green-dostavka.by/product/syr-tilzitskij-45percent-fas-200-g-tm-yas-belous-1622601',
  },
  cheeseYasBelousBelorusskoeZoloto200: {
    name: 'Сыр Ясь Белоус Белорусское золото 45% фас 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-yas-belous-belorusskoe-zoloto-200g.webp',
    source:
      'https://arbuz.kz/ru/almaty/catalog/item/333722-syr_yas_belous_belorusskoe_zoloto_45_200_g',
  },
  cheeseYasBelousRossiyskiyMolodoy200: {
    name: 'Сыр Ясь Белоус Российский молодой 50% фас 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-yas-belous-rossiyskiy-molodoy-200g.webp',
    source:
      'https://arbuz.kz/ru/almaty/catalog/item/290713-syr_yas_belous_rossiiskii_molodoi_s_m_d_zh_50_fas_200_g',
  },
  cheeseKantaliYasBelous200: {
    name: 'Сыр Кантали Ясь Белоус фас 30% 200 г',
    src:
      import.meta.env.BASE_URL + 'products/cheese-kantali-yas-belous-200g.webp',
    source:
      'https://green-dostavka.by/product/syr-kantali-yas-belous-fas-30percent-200-g-up-1602003',
  },
  cheeseDankeKostromskoyTraditsionnyy180: {
    name: 'Сыр DANKE Костромской традиционный 45% 180 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-kostromskoy-traditsionnyy-180g.webp',
    source:
      'https://green-dostavka.by/product/syr-kostromskoj-tradicionnyj-danke-fas-45percent-1474366',
  },
  cheeseDankeGercogPazhitnik180: {
    name: 'Сыр DANKE Герцог с пажитником 45% 180 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-gercog-pazhitnik-180g.webp',
    source:
      'https://green-dostavka.by/product/syr-danke-gercog-s-pazhitnikov-fas-45percent-pplenka-gaz-1548348',
  },
  cheeseExponentaFitnesKunzhutLen165: {
    name: 'Сыр EXPONENTA Фитнес Чиз с кунжутом и льном 35% 165 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-exponenta-fitnes-kunzhut-len-165g.webp',
    source:
      'https://green-dostavka.by/product/syr-exponenta-fitnes-chiz-s-kunzhutom-i-lnom-35percent-165-g-pplenka-gaz-1620843',
  },
  cheeseExponentaFitnesPaprikaMorkov165: {
    name: 'Сыр EXPONENTA Фитнес Чиз с паприкой и морковью 35% 165 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-exponenta-fitnes-paprika-morkov-165g.webp',
    source:
      'https://green-dostavka.by/product/syr-exponenta-fitnes-chiz-s-paprikoj-i-morkovyu-35percent-1621703',
  },
  cheeseMolochnyyMirActiveLifeBezlaktoznyy200: {
    name: 'Сыр Молочный мир Active Life безлактозный 45% 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-active-life-bezlaktoznyy-200g.webp',
    source:
      'https://green-dostavka.by/product/syr-bezlaktoznyj-active-life-molochnyj-mir-fas-45percent-up-mm-1549114',
  },
  cheeseMolochnyyMirSlivochnyy200: {
    name: 'Сыр Молочный мир Сливочный 50% 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-slivochnyy-200g.webp',
    source:
      'https://wolt.com/ru/kaz/almaty/venue/belorusskiye-producty-1-tole-bi/items/menucategory-31',
  },
  cheeseMolochnyyMirSmetankovyy200: {
    name: 'Сыр Молочный мир Сметанковый 50% 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-smetankovyy-200g.webp',
    source:
      'https://wolt.com/ru/kaz/almaty/venue/belorusskiye-producty-1-tole-bi/items/menucategory-31',
  },
  cheeseMolochnyyMirLegkiy200: {
    name: 'Сыр Молочный мир Легкий 20% 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-legkiy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMolochnyyMirRossiyskiyOsobyy200: {
    name: 'Сыр Молочный мир Российский особый 50% 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-rossiyskiy-osobyy-200g.webp',
    source:
      'https://green-dostavka.by/product/syr-rossijskij-osobyj-porc-50percent-200g-molochnyj-mir-1624043',
  },
  cheeseMolochnyyMirTilziter200: {
    name: 'Сыр Молочный мир Тильзитер 45% 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-tilziter-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMolochnyyMirGollandskiyPremium200: {
    name: 'Сыр Молочный мир Голландский Премиум 45% 200 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-gollandskiy-premium-200g.webp',
    source:
      'https://wolt.com/ru/kaz/almaty/venue/belorusskiye-producty-1-tole-bi/items/menucategory-31',
  },
  cheeseBabushkinaKrinkaSlavyanskiy180: {
    name: 'Сыр Бабушкина крынка Славянский 50% 180 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-babushkina-krinka-slavyanskiy-180g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseBabushkinaKrinkaBelorusskoeZoloto180: {
    name: 'Сыр ТМ Бабушкина крынка Белорусское золото 45% 180 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-babushkina-krinka-belorusskoe-zoloto-180g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePresidentLeGrenierExtraFondant200: {
    name: 'Сыр мягкий President Le Grenier Extra Fondant с бел плюс 60% 200 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-president-le-grenier-extra-fondant-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseBabushkinaKrinkaMoguchiyLev180: {
    name: 'Сыр ТМ Бабушкина крынка Могучий Лев с ароматом топленого молока 45% 180 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-babushkina-krinka-moguchiy-lev-180g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseAlgerdGaudaGrand250: {
    name: 'Сыр Альгерд Гауда GRAND 45% 250 г флоу-пак',
    src:
      import.meta.env.BASE_URL + 'products/cheese-algerd-gauda-grand-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseAlgerdMonarh250: {
    name: 'Сыр Альгерд Монарх 45% 250 г флоу-пак',
    src: import.meta.env.BASE_URL + 'products/cheese-algerd-monarh-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseYanSyrodelAlgerdAsyago250: {
    name: 'Сыр Ян сыродел Альгерд Асьяго 45% 250 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-yan-syrodel-algerd-asyago-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseAlgerdParmezanKlassicheskiy250: {
    name: 'Сыр Альгерд Пармезан классический 45% 250 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-algerd-parmezan-klassicheskiy-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseSlavyanskieTraditsiiSlivochnyy200: {
    name: 'Сыр Славянские традиции Сливочный 45% 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-slavyanskie-traditsii-slivochnyy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseSlavyanskieTraditsiiTilziter200: {
    name: 'Сыр Славянские традиции Тильзитер 45% 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-slavyanskie-traditsii-tilziter-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMinskayaMarkaGauda200: {
    name: 'Сыр Минская марка Гауда 45% 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-minskaya-marka-gauda-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMinskayaMarkaRossiyskiyElit200: {
    name: 'Сыр Минская марка Российский элит 45% 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-minskaya-marka-rossiyskiy-elit-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaSlivochnyySlicenarez150: {
    name: 'Сыр творожный Svezа Сливочный слайс нарез 60% 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-slivochnyy-slicenarez-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaProvansTravySlicenarez150: {
    name: 'Сыр творожный Svezа с прованскими травами слайс нарез 60% 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-provans-travy-slicenarez-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyBrestLitovskKopchenyy150: {
    name: 'Сыр плавленый Брест-Литовск Копченый 40% ломтевой слайс нарез 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-brest-litovsk-kopchenyy-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskSlivochnyy130: {
    name: 'Сыр полутвердый Брест-Литовск Сливочный слайс нарез 50% 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-slivochnyy-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskKlassicheskiy130: {
    name: 'Сыр полутвердый Брест-Литовск Классический слайс нарез 45% 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-klassicheskiy-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskLegkiy130: {
    name: 'Сыр полутвердый Брест-Литовск Легкий слайс нарез 35% 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-legkiy-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskMaasdam130: {
    name: 'Сыр полутвердый Брест-Литовск Маасдам слайс нарез 45% 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-maasdam-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskShveytsarskiy130: {
    name: 'Сыр полутвердый Брест-Литовск Швейцарский слайс нарез с ароматом топленого молока 45%',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-shveytsarskiy-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskGollandskiy130: {
    name: 'Сыр полутвердый Брест-Литовск Голландский слайс нарез 45% 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-gollandskiy-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskRossiyskiy130: {
    name: 'Сыр полутвердый Брест-Литовск Российский слайс нарез 50% 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-rossiyskiy-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskFinskiy130: {
    name: 'Сыр полутвердый Брест-Литовск Финский слайс нарез 45% 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-finskiy-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMolochnyyMirGollandskiyPremiumSlicer150: {
    name: 'Сыр Молочный мир Голландский Премиум 45% слайсер 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-gollandskiy-premium-slicer-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMolochnyyMirRossiyskiyOsobyySlicenarez150: {
    name: 'Сыр Молочный мир Российский особый слайс нарез 50% фас 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-rossiyskiy-osobyy-slicenarez-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMolochnyyMirSmetankovyySlicenarez150: {
    name: 'Сыр Молочный мир Сметанковый слайс нарез 50% фас 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-smetankovyy-slicenarez-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePostavyGorodovSlivochnyy150: {
    name: 'Сыр Поставы городок Сливочный 45% 150 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-postavy-gorodov-slivochnyy-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePostavyGorodovParmezanGrand150: {
    name: 'Сыр Поставы городок Пармезан Гранд 45% 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-postavy-gorodov-parmezan-grand-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseAlgerdParmezanKlassicheskiySlicenarez140: {
    name: 'Сыр Альгерд Пармезан Классический слайс нарез 45% 140 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-algerd-parmezan-klassicheskiy-slicenarez-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaSlivochnyy350: {
    name: 'сыр творожный sveza сливочный 60% 350 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-slivochnyy-350g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaSlivochnyy150: {
    name: 'Сыр творожный Svezа Сливочный 60% 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-slivochnyy-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaLegkiy150: {
    name: 'Сыр творожный Svezа Легкий 35% 150 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-legkiy-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaSZelenyu150: {
    name: 'Сыр творожный Svezа с зеленью 60% 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-s-zelenyu-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaSAvokado150: {
    name: 'Сыр творожный Svezа с авокадо 60% 150 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-s-avokado-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaTryufel150: {
    name: 'Сыр творожный Svezа трюфель 60% 150 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-tryufel-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskKlassicheskiy500: {
    name: 'Сыр полутвердый Брест-Литовск Классический 45% 500 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-klassicheskiy-500g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskKlassicheskiyBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Классический нарез 45% брусок 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-klassicheskiy-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskLegkiyBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Легкий нарез 35% брусок 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-legkiy-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskMaasdamBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Маасдам нарез 45% брусок 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-maasdam-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskShveytsarskiy200: {
    name: 'Сыр полутвердый Брест-Литовск Швейцарский с аромат топленого молока 40% 200 г флоу',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-shveytsarskiy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskSAromatomToplenogoMolokaBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск с ароматом топленого молока нарез 45% брусок 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-s-aromatom-toplenogo-moloka-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskRossiyskiyBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Российский нарез 50% брусок 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-rossiyskiy-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBrestLitovskMaasdamVyderzh6MesBrusok200: {
    name: 'Сыр творожный Брест-Литовск Маасдам 40% (выдерж.6 мес) нарез брусок 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-brest-litovsk-maasdam-vyderzh-6-mes-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBrestLitovskVyderzhannyyEkstra130: {
    name: 'Сыр творожный Брест-Литовск Выдержанный экстра 45% (выдерж. 12 мес) 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-brest-litovsk-vyderzhannyy-ekstra-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBrestLitovskSaver130: {
    name: 'Сыр творожный Брест-Литовск Савъер 50% (выдерж. 4 мес) 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-brest-litovsk-saver-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBrestLitovskVyderzhannyy12MesTertyy50: {
    name: 'Сыр творожный Брест-Литовск Выдержанный (12 мес) тертый 45% 50 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-brest-litovsk-vyderzhannyy-12-mes-tertyy-50g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBrestLitovskEkstraVyderzhannyyTertyy300: {
    name: 'Сыр творожный Брест-Литовск экстра выдержанный тертый 45% 300 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-brest-litovsk-ekstra-vyderzhannyy-tertyy-300g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePostavyGorodokBelorusskoeZoloto180: {
    name: 'Сыр Поставы городок Белорусское золото 45% 180 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-postavy-gorodok-belorusskoe-zoloto-180g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePostavyGorodokParmezanGrand180: {
    name: 'Сыр Поставы городок Пармезан Гранд 45% 180 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-postavy-gorodok-parmezan-grand-180g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePostavyGorodokSmetankovyy180: {
    name: 'Сыр Поставы городок Сметанковый 45% 180 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-postavy-gorodok-smetankovyy-180g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePostavyGorodokCheddarRed180: {
    name: 'Сыр Поставы городок Cheddar Red 50% 180 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-postavy-gorodok-cheddar-red-180g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBrestLitovskMaasdamVyderzh6Mes130: {
    name: 'Сыр творожный Брест-Литовск Маасдам 40% (выдерж. 6 мес) 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-brest-litovsk-maasdam-vyderzh-6-mes-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaVozdushnyySlivochnyy150: {
    name: 'Сыр творожный Svezа Воздушный сливочный 60% 150 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-vozdushnyy-slivochnyy-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaVozdushnyySZelenyu150: {
    name: 'Сыр творожный Svezа Воздушный с зеленью 60% 150 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-vozdushnyy-s-zelenyu-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaVozdushnyySAvokado150: {
    name: 'Сыр творожный Svezа Воздушный с авокадо 60% 150 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-vozdushnyy-s-avokado-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaVozdushnyySPaprikoy150: {
    name: 'Сыр творожный Svezа Воздушный с паприкой 60% 150 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-vozdushnyy-s-paprikoy-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaVozdushnyySLososem120: {
    name: 'Сыр творожный Svezа Воздушный с лососем 60% 120 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-vozdushnyy-s-lososem-120g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaVozdushnyySKrevetkoy120: {
    name: 'Сыр творожный Svezа Воздушный с креветкой 60% 120 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-vozdushnyy-s-krevetkoy-120g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaSlivochnyy200: {
    name: 'Сыр творожный Svezа Сливочный 50% 200 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-slivochnyy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaSProvanskimiTravami200: {
    name: 'Сыр творожный Svezа с прованскими травами 50% 200 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-s-provanskimi-travami-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySvezaSlivochnyy100: {
    name: 'Сыр творожный Svezа Сливочный 50% 100 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-sveza-slivochnyy-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskSlivochnyy500: {
    name: 'Сыр полутвердый Брест-Литовск Сливочный 50% 500 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-slivochnyy-500g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskCheddarBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Чеддер 45% брусок 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-cheddar-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskGauda200: {
    name: 'Сыр полутвердый Брест-Литовск Гауда 45% 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-gauda-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskFinskiyBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Финский нарез 45% брусок 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-finskiy-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskMonastyrskiyBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Монастырский нарез 45% брусок 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-monastyrskiy-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskPoshekhonskiyBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Пошехонский нарез 45% брусок 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-poshekhonskiy-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskGollandskiyBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Голландский нарез 45% брусок 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-gollandskiy-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskKlassicheskiyTertyy200: {
    name: 'Сыр полутвердый Брест-Литовск Классический тертый 45% 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-klassicheskiy-tertyy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskTraditsionnyyTertyy200: {
    name: 'Сыр полутвердый Брест-Литовск Традиционный тертый 45% 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-traditsionnyy-tertyy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskMaasdamTertyy200: {
    name: 'Сыр полутвердый Брест-Литовск Маасдам тертый 45% 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-maasdam-tertyy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseYanSyrodelParmezanKlassicheskiyTertyy180: {
    name: 'Сыр твердый Ян сыродел Пармезан классический терт 45% 180 г дой-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-yan-syrodel-parmezan-klassicheskiy-tertyy-180g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBrestLitovskSlivochnyyNarezBrusok200: {
    name: 'Сыр полутвердый Брест-Литовск Сливочный нарез 50% брусок 200 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-brest-litovsk-slivochnyy-narez-brusok-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiySvezaFetaNezhnaya250: {
    name: 'Сыр мягкий Svezа Фета Нежная 40% 250 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-sveza-feta-nezhnaya-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiySvezaBrynzaNezhnaya250: {
    name: 'Сыр мягкий Svezа Брынза Нежная 40% 250 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-sveza-brynza-nezhnaya-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyySvezaSuluguni350: {
    name: 'Сыр полутвердый Svezа Сулугуни 40% 350 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-sveza-suluguni-350g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyySvezaMotsarellaDlyaPitstsy350: {
    name: 'Сыр полутвердый Svezа Моцарелла для пиццы 40% 350 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-sveza-motsarella-dlya-pitstsy-350g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyySvezaSuluguni200: {
    name: 'Сыр полутвердый Svezа Сулугуни 40% 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-sveza-suluguni-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyySvezaMotsarellaDlyaPitstsy200: {
    name: 'Сыр полутвердый Svezа Моцарелла для пиццы 40% 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-sveza-motsarella-dlya-pitstsy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoSlivochnyy350: {
    name: 'Сыр плавленый Ласковое лето сливочный 40% 350 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-slivochnyy-350g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoSlivochnyyVkusVetchiny350: {
    name: 'Сыр плавленый Ласковое лето сливочный вкус ветчины 40% 350 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-slivochnyy-vkus-vetchiny-350g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoSlivochnyy170: {
    name: 'Сыр плавленый Ласковое лето сливочный 40% 170 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-slivochnyy-170g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoVkusSyraKopchenogoMinchanka170: {
    name: 'Сыр плавленый Ласковое лето вкус сыра копченого Минчанка 45% 170 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-vkus-syra-kopchenogo-minchanka-170g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoVkusVetchina170: {
    name: 'Сыр плавленый Ласковое лето вкус ветчина 40% 170 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-vkus-vetchina-170g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoMinchanka170: {
    name: 'Сыр плавленый Ласковое лето Минчанка 45% 170 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-minchanka-170g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoVkusShokoladSladkiy170: {
    name: 'Сыр плавленый Ласковое лето вкус шоколад сладкий 30% 170 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-vkus-shokolad-sladkiy-170g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoVkusMaasdam170: {
    name: 'Сыр плавленый Ласковое лето вкус маасдам 45% 170 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-vkus-maasdam-170g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoSlivochnyyVkusCheddar170: {
    name: 'Сыр плавленый Ласковое лето сливочный вкус чеддер 40% 170 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-slivochnyy-vkus-chedder-170g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoOrbita90: {
    name: 'Сыр плавленый Ласковое лето Орбита 30% 90 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-orbita-90g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoShokoladnyySladkiy90: {
    name: 'Сыр плавленый Ласковое лето Шоколадный сладкий 30% 90 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-shokoladnyy-sladkiy-90g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoDruzhba90: {
    name: 'Сыр плавленый Ласковое лето Дружба 45% 90 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-druzhba-90g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoSlivochnyy90: {
    name: 'Сыр плавленый Ласковое лето Сливочный 40% 90 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-slivochnyy-90g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyLaskovoeLetoSVetchinoy90: {
    name: 'Сыр плавленый Ласковое лето с ветчиной 40% 90 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-laskovoe-leto-s-vetchinoy-90g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyKobrinskieSyryKobrinskiy80: {
    name: 'Сыр плавленый Кобринские сыры Кобринский 40% 80 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-kobrinskie-syry-kobrinskiy-80g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyKobrinskieSyryLyubitelskiy80: {
    name: 'Сыр плавленый Кобринские сыры Любительский 45% 80 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-kobrinskie-syry-lyubitelskiy-80g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyy1MOrshanskiy80: {
    name: 'Сыр плавленый 1М Оршанский 30% 80 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-1m-orshanskiy-80g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyy1MLyubitelskiy80: {
    name: 'Сыр плавленый 1М Любительский 45% 80 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-1m-lyubitelskiy-80g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyy1MDruzhba80: {
    name: 'Сыр плавленый 1М Дружба 55% 80 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-1m-druzhba-80g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyy1MKislomolochnyy80: {
    name: 'Сыр плавленый 1М Кисломолочный 45% 80 г фольга',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-1m-kislomolochnyy-80g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyHochlandChizburger200: {
    name: 'Сыр плавленый Hochland чизбургер 50% 200 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-chizburger-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyHochlandGribySLukom230: {
    name: 'Сыр плавленый Hochland грибы с луком 40% 230 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-griby-s-lukom-230g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyHochlandIndeykaSProvanskimiTravami230: {
    name: 'Сыр плавленый Hochland индейка с прованскими травами 40% 230 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-indeyka-s-provanskimi-travami-230g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBonfestoKremChizKrevetkiIZelen140: {
    name: 'Сыр творожный Bonfesto крем чиз креветки и зелень 65% 140 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-bonfesto-krem-chiz-krevetki-i-zelen-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBonfestoKremChizSlivochnyy140: {
    name: 'Сыр творожный Bonfesto крем чиз сливочный 65% 140 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-bonfesto-krem-chiz-slivochnyy-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBonfestoKremChizBalanceOvoshchiGril65: {
    name: 'Сыр творожный Bonfesto крем чиз Balance с наполнителем со вкусом овощи гриль 65%',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-bonfesto-krem-chiz-balance-ovoshchi-gril-65.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBonfestoKremChizBalancePestoIBazilik140: {
    name: 'Сыр творожный Bonfesto крем чиз Balance песто и базилик 65% 140 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-bonfesto-krem-chiz-balance-pesto-i-bazilik-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBonfestoKremChizSTrufelem140: {
    name: 'Сыр творожный Bonfesto крем чиз с трюфелем 65% 140 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-bonfesto-krem-chiz-s-trufelem-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBonfestoKremChizVozdushnyyLosos125: {
    name: 'Сыр творожный Bonfesto крем чиз воздушный лосось 65% 125 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-bonfesto-krem-chiz-vozdushnyy-losos-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBonfestoKremChizVozdushnyyPestoIBazilik125: {
    name: 'Сыр творожный Bonfesto крем чиз воздушный песто и базилик 65% 125 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-bonfesto-krem-chiz-vozdushnyy-pesto-i-bazilik-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyUmalatRibliSAdzhikoy130: {
    name: 'Сыр творожный Умалат Рибли с аджикой 60% 130 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-umalat-ribli-s-adzhikoy-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyTvorozhnyyUmalatRibliSKhrenomIChesnokom130: {
    name: 'Сыр мягкий творожный Умалат Рибли с хреном и чесноком 60% 130 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-tvorozhnyy-umalat-ribli-s-khrenom-i-chesnokom-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyUmalatRibliSTravami130: {
    name: 'Сыр творожный Умалат Рибли с травами 60% 130 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-umalat-ribli-s-travami-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyUmalatRibliSoSlavnoySochyu130: {
    name: 'Сыр творожный Умалат Рибли со славной сочью 60% 130 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-umalat-ribli-so-slavnoy-sochyu-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyViolettaSZelenyu140: {
    name: 'Сыр творожный Виолетта с зеленью 70% 140 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-violetta-s-zelenyu-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyViolettaSKrevetkami140: {
    name: 'Сыр творожный Виолетта с креветками 70% 140 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-violetta-s-krevetkami-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyViolettaShokoladnyy140: {
    name: 'Сыр творожный Виолетта шоколадный 50% 140 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-violetta-shokoladnyy-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyViolettaSlivochnyy140: {
    name: 'Сыр творожный Виолетта Сливочный 70% 140 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-violetta-slivochnyy-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoRikotta250: {
    name: 'Сыр мягкий Bonfesto Рикотта 40% 250 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-rikotta-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoRikottaBalance220: {
    name: 'Сыр мягкий Bonfesto Рикотта Balance 25% 220 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-rikotta-balance-220g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoRikottaLimon125: {
    name: 'Сыр мягкий Bonfesto Рикотта лимон 40% 125 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-rikotta-limon-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoRikottaMalina125: {
    name: 'Сыр мягкий Bonfesto Рикотта малина 40% 125 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-rikotta-malina-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoRikottaSolenaKaramel125: {
    name: 'Сыр мягкий Bonfesto Рикотта соленая карамель 40% 125 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-rikotta-solena-karamel-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoRikottaPersik125: {
    name: 'Сыр мягкий Bonfesto Рикотта персик 40% 125 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-rikotta-persik-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyySvezaMotsarellaTertyy200: {
    name: 'Сыр полутвердый Svezа Моцарелла тертый 40% фас 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-sveza-motsarella-tertyy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiySvezaMotsarellaMyagkiy150: {
    name: 'Сыр мягкий Svezа Моцарелла мягкий 45% 150 г мультивак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-sveza-motsarella-myagkiy-150g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiySvezaMotsarellaMini100: {
    name: 'Сыр мягкий Svezа Моцарелла мини 45% 100 г мультивак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-sveza-motsarella-mini-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiySvezaMotsarella100: {
    name: 'Сыр мягкий Svezа Моцарелла 45% 100 г мультивак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-sveza-motsarella-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseBonfestoMotsarella12Sharikov100: {
    name: 'Сыр Bonfesto Моцарелла 12 шариков 45% 100 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-bonfesto-motsarella-12-sharikov-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseGalbaniMotsarella125: {
    name: 'Сыр Galbani Моцарелла 45% 125 г пленка',
    src:
      import.meta.env.BASE_URL + 'products/cheese-galbani-motsarella-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoBalanceMotsarellaMaxi100: {
    name: 'Сыр мягкий Bonfesto BALANCE Моцарелла MAXI 30% 100 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-balance-motsarella-maxi-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoBalanceMotsarellaMini100: {
    name: 'Сыр мягкий Bonfesto BALANCE Моцарелла MINI 30% 100 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-balance-motsarella-mini-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyVerhniyLugMotsarellaDlyaPitstsyNarez200: {
    name: 'Сыр полутвердый Верхний луг Моцарелла для пиццы нарез 40% 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-verhniy-lug-motsarella-dlya-pitstsy-narez-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseKolbasnyyLaskovoeLetoMinchankaKopchPlavlen1Kg: {
    name: 'Сыр колбасный Ласковое лето Минчанка копч плавлен 40% вес 1 кг пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-kolbasnyy-laskovoe-leto-minchanka-kopch-plavlen-1kg.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseKolbasnyyLaskovoeLetoMinchankaKopchenyyPlavlen300: {
    name: 'Сыр колбасный Ласковое лето Минчанка копченый плавлен 40% 300 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-kolbasnyy-laskovoe-leto-minchanka-kopchenyy-plavlen-300g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  produktPlavlenyyHutorskoyKopch300: {
    name: 'Продукт плавленый Хуторской копч 40% 300 г парафин',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-plavlenyy-hutorskoy-kopch-300g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseSlivochnyyPrettoMyagkiy200: {
    name: 'Сыр сливочный Pretto мягкий 50% 200 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-slivochnyy-pretto-myagkiy-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyUnagrandeKremChizSlivochnyyBezLaktozy140: {
    name: 'Сыр мягкий UNAGRANDE крем чиз сливочный без лактозы 70% 140 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-unagrande-krem-chiz-slivochnyy-bez-laktozy-140g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyUnagrandeMaskarponeBezLaktozy250: {
    name: 'Сыр мягкий UNAGRANDE Маскарпоне без лактозы 80% 250 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-unagrande-maskarpone-bez-laktozy-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiySantabeneMaskarpone250: {
    name: 'Сыр мягкий Santabene Маскарпоне 80% 250 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-santabene-maskarpone-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoMaskarpone500: {
    name: 'Сыр мягкий Bonfesto Маскарпоне 78% 500 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-maskarpone-500g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyBonfestoMaskarpone250: {
    name: 'Сыр мягкий Bonfesto Маскарпоне 78% 250 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-bonfesto-maskarpone-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBonfestoKremChizSlivochnyy400: {
    name: 'Сыр творожный Bonfesto крем чиз сливочный 70% 400 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-bonfesto-krem-chiz-slivochnyy-400g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyBonfestoKremChizEkstrazhirnyy400: {
    name: 'Сыр творожный Bonfesto крем чиз экстражирный 70% 400 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-bonfesto-krem-chiz-ekstrazhirnyy-400g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyCreamNuvoProfession200: {
    name: 'Сыр творожный Cream Nuvo Профессион 65% 200 г контейнер',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-cream-nuvo-profession-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyyCreamNuvoProfession380: {
    name: 'Сыр творожный Cream Nuvo Профессион 65% 380 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-cream-nuvo-profession-380g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyHochlandFetaksa200: {
    name: 'Сыр плавленый Hochland ФЕТАКСА 45% 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-fetaksa-200g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyAristeyFetu250: {
    name: 'Сыр мягкий Аристей Фету 45% 250 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-aristey-fetu-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseRassolnyyAristeyBrynza250: {
    name: 'Сыр рассольный Аристей Брынза 45% 250 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-rassolnyy-aristey-brynza-250g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePlavlenyyYanSyrodelPhiladelphiaClassic180: {
    name: 'Сыр плавленый Ян сыродел PHILADELPHIA Classic 60% 180 г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-yan-syrodel-philadelphia-classic-180g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyChefWorks10Percent800: {
    name: 'Сыр мягкий Chef Works 10% 800 г плоток',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-chef-works-10-percent-800g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTvorozhnyySavushkinNogesaSlivochnyy1Kg: {
    name: 'Сыр творожный Савушкин Ногеса сливочный 65% 1 кг ведро',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-tvorozhnyy-savushkin-nogesa-slivochnyy-1kg.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyChefWorks40Percent800: {
    name: 'Сыр мягкий Chef Works 40% 800 г плоток',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-chef-works-40-percent-800g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyVerhniyLugMotsarellaChiledzhiniKopchenyy145: {
    name: 'Сыр полутвердый Верхний луг Моцарелла Чильеджини копченый 45% 145 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-verhniy-lug-motsarella-chiledzhini-kopchenyy-145g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyBonfestoProvolettaKopchenyy120: {
    name: 'Сыр полутвердый Bonfesto Проволета копченый 45% 120 г дой-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-bonfesto-provoletta-kopchenyy-120g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  produktBelkovoZhirovoyMolodoBalanceKosichkaKopchenaya235: {
    name: 'Продукт белково-жировой Molodo balance Косичка копченая 40% 235 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-belkovo-zhirovoy-molodo-balance-kosichka-kopchenaya-235g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseKopchenyyBrovarskiySyrChechil43: {
    name: 'Сыр копченый Броварский сыр Чечил 43% 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-kopchenyy-brovarskiy-syr-chechil-43-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseKopchenyyBrovarskiyKosichkaSyrnaya43: {
    name: 'Сыр копченый Броварский сыр Косичка сырная 43% 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-kopchenyy-brovarskiy-kosichka-syrnaya-43-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseRassolnyyBrovarskiySyrChechil45: {
    name: 'Сыр рассольный Броварский сыр Чечил 45% 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-rassolnyy-brovarskiy-syr-chechil-45-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMolochnoeUtroKosaKopchenyy95: {
    name: 'Сыр Молочное утро Коса копченый 95 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnoe-utro-kosa-kopchenyy-95g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseRassolnyySyragorKosichkaSyrnayaKopch43: {
    name: 'Сыр рассольный Сырагор Косичка сырная копч 43% 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-rassolnyy-syragor-kosichka-syrnaya-kopch-43-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseSochinskiyKosichkaKopchenyy100: {
    name: 'Сыр Сочинский Косичка копченый 100 г флоу-пак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-sochinskiy-kosichka-kopchenyy-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  produktPlavlenyyHutorskoyDzhiliKopch100: {
    name: 'Продукт плавленый Хуторской Джили копч 40% 100 г в/уп',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-plavlenyy-hutorskoy-dzhili-kopch-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  produktPlavlenyyHutorskoyDzhiliKopchSZelenyuIChesnokom100: {
    name: 'Продукт плавленый Хуторской Джили копч с зеленью и чесноком 40% 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-plavlenyy-hutorskoy-dzhili-kopch-s-zelenyu-i-chesnokom-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  produktPlavlenyyHutorskoyDzhiliKopchSVyalenymiTomatami100: {
    name: 'Продукт плавленый Хуторской Джили копч с вялеными томатами 40% 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/produkt-plavlenyy-hutorskoy-dzhili-kopch-s-vyalenymi-tomatami-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseOckapKPivuKopch50: {
    name: 'Сыр OCKAP К пиву копч 45% 50 г в/уп',
    src:
      import.meta.env.BASE_URL + 'products/cheese-ockap-k-pivu-kopch-50g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheesePolutverdyyDzhiliGlubokskiyKPivuKopch100: {
    name: 'Сыр полутвердый Джили Глубокский к пиву копч 50% 100 г пакет',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-dzhili-glubokskiy-k-pivu-kopch-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiySupremeSBelPlus125: {
    name: 'Сыр мягкий Supreme с бел плюс 60% 125 г булбул',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-supreme-s-bel-plus-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMyagkiyMonbriSlivochnyyBelPles125: {
    name: 'Сыр мягкий МОНБРИ сливочный с бел плес 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-monbri-slivochnyy-bel-ples-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyGrandPlaisirCamembertBelPles125: {
    name: 'Сыр мягкий Grand Plaisir Камамбер с бел плес 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-grand-plaisir-camembert-bel-ples-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyMonbriPazhitnikBelPles125: {
    name: 'Сыр мягкий МОНБРИ с пажитником с бел плес 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-monbri-pazhitnik-bel-ples-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyGrandPlaisirBrieBelPles125: {
    name: 'Сыр мягкий Grand Plaisir Бри с бел плес 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-grand-plaisir-brie-bel-ples-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyVitalatCamembert45125: {
    name: 'Сыр мягкий VITALAT Камамбер 45% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-vitalat-camembert-45-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyVitalatBrie60125: {
    name: 'Сыр мягкий VITALAT Бри 60% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-vitalat-brie-60-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyPresidentCamembert45125: {
    name: 'Сыр мягкий President Камамбер с бел плес 45% брусок 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-president-camembert-45-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyPresidentPetitBrie60125: {
    name: 'Сыр мягкий President Petit Brie с бел плес 60% брусок 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-president-petit-brie-60-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyDankeCamembert50125: {
    name: 'Сыр мягкий DANKE Камамбер с бел плес 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-danke-camembert-50-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyDankeCamembertTruffle50100: {
    name: 'Сыр мягкий DANKE Камамбер с трюфелем с бел плес 50% 100 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-danke-camembert-truffle-50-100g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyBergerCamembert50125: {
    name: 'Сыр мягкий BERGER Camembert с бел плес 50% 125 г картбул',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-berger-camembert-50-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyTemplierCamembertWhiteMold50125: {
    name: 'Сыр мягкий TEMPLIER Камамбер с белой плесенью 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-templier-camembert-white-mold-50-125g.webp',
    source: 'Фото пользователя',
  },
  creamCheesePleasureBlueMold70: {
    name: 'Крем-сыр Cheese Pleasure с голубой плесенью 70 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cream-cheese-pleasure-blue-mold-70g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  creamCheesePleasureBleuBlueMoldAlmond70: {
    name: 'Крем-сыр Cheese Pleasure Блю с голубой плесенью и миндалем 70 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cream-cheese-pleasure-bleu-blue-mold-almond-70g.webp',
    source: 'Фото пользователя',
  },
  creamCheeseDorbluSlicedSmetana80: {
    name: 'Крем-сыр Слайс-сметан. 1908 DORBLU а ля сметан с голубой плесенью 55% 80 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cream-cheese-dorblu-sliced-smetana-80g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseNaturaSelectionBlueCheese100: {
    name: 'Сыр NATURA SELECTION Blue Cheese с голубой плесенью 50% 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-natura-selection-blue-cheese-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseNaturaSelectionBrieTruffle50100: {
    name: 'Сыр NATURA SELECTION Бри с бел плес с трюфелем 50% 100 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-natura-selection-brie-truffle-50-100g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyPresidentBrie60200: {
    name: 'Сыр President Бри с бел плес 60% 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-president-brie-60-200g.webp',
    source: 'Фото пользователя',
  },
  cheesePresidentSnackALaFrancaise60170: {
    name: 'Сыр President Снэк а ля франсез с бел плес 60% 170 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-president-snack-a-la-francaise-60-170g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyDankeBrie50125: {
    name: 'Сыр мягкий DANKE Бри с бел плес 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-danke-brie-50-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseDorbluBlueMold100: {
    name: 'Сыр ДОРБЛЮ с голубой плесенью 50% 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-dorblu-blue-mold-100g.webp',
    source: 'Фото пользователя',
  },
  cheeseVurdInsterburgClassicBlueMold100: {
    name: 'Сыр ВЮРД Инстербург Классический с голубой благородной плесенью 50% 100 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-vurd-insterburg-classic-blue-mold-100g.webp',
    source: 'Фото пользователя',
  },
  cheeseNaturaSelectionBrie60125: {
    name: 'Сыр NATURA SELECTION Бри с бел плес 60% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-natura-selection-brie-60-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseNaturaSelectionCamembert50125: {
    name: 'Сыр NATURA SELECTION Камамбер с бел плес 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-natura-selection-camembert-50-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseWhiteCheeseZhukovkaBrie60125: {
    name: 'Сыр White Cheese from Zhukovka Бри Белый сыр из Жуковки 60% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-white-cheese-zhukovka-brie-60-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseWhiteCheeseZhukovkaCamembertBeliy50125: {
    name: 'Сыр White Cheese from Zhukovka Камамбер Белый сыр из Жуковки 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-white-cheese-zhukovka-camembert-beliy-50-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseWhiteCheeseZhukovkaCamembertGrill50125: {
    name: 'Сыр White Cheese from Zhukovka Камамбер с белой плесенью для гриля 50% 125 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-white-cheese-zhukovka-camembert-grill-50-125g.webp',
    source: 'Фото пользователя',
  },
  cheesePlateVkusnyyStandartSkazochnyyVoyazh185: {
    name: 'Сырная тарелка Вкусный стандарт Для тебя Сказочный вояж 185 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plate-vkusnyy-standart-skazochnyy-voyazh-185g.webp',
    source: 'Фото пользователя',
  },
  cheesePlateVkusnyyStandartN7185: {
    name: 'Сырная тарелка Вкусный стандарт Сырная тарелка N7 185 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plate-vkusnyy-standart-n7-185g.webp',
    source: 'Фото пользователя',
  },
  cheeseWeightedBlueWhiteMold: {
    name: 'Сыры весовые с голубой и белой плесенью (п-ки Лакталис, ММ3-1, Шедевры вкуса)',
    src:
      import.meta.env.BASE_URL + 'products/cheese-weighted-blue-white-mold.webp',
    source: 'Фото пользователя',
  },
  cheeseWeightedAged: {
    name: 'Сыры весовые выдержанные (пармезан, маасдам и др)',
    src: import.meta.env.BASE_URL + 'products/cheese-weighted-aged.webp',
    source: 'Фото пользователя',
  },
  cheeseWeightedBrestLitovskSavierMezanVyderzhannyy: {
    name: 'Сыры весовые Брест-Литовск (Савъер, Мезан, Выдержанный)',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-weighted-brest-litovsk-savier-mezan-vyderzhannyy.webp',
    source: 'Фото пользователя',
  },
  cheeseAlherdDzhyugasKolotyy45150: {
    name: 'Сыр Альгерд Джюгас колотый 45% 150г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-alherd-dzhyugas-kolotyy-45-150g.webp',
    source: 'Фото пользователя',
  },
  cheeseAlherdParmesanClassicKolotyy45150: {
    name: 'Сыр Альгерд Пармезан Классический 45% (выдержанный 6 мес) колотый 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-alherd-parmesan-classic-kolotyy-45-150g.webp',
    source: 'Фото пользователя',
  },
  cheeseAlherdGojusVyderzhKopchenyy45150: {
    name: 'Сыр Альгерд GOJUS выдерж 45% копченый 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-alherd-gojus-vyderzh-kopchenyy-45-150g.webp',
    source: 'Фото пользователя',
  },
  cheeseDankeSverhtverdyyParmesan6M100: {
    name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 6мес) 100 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-sverhtverdyy-parmesan-6m-100g.webp',
    source: 'Фото пользователя',
  },
  cheeseDankeParmesan9MKopchenyy100: {
    name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 9 мес) копченый 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-parmesan-9m-kopchenyy-100g.webp',
    source: 'Фото пользователя',
  },
  cheeseSverhtverdyyParmesanKopchenyy100: {
    name: 'Сыр сверхтвердый ПАРМЕЗАН 40% копченый 100 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-sverhtverdyy-parmesan-kopchenyy-100g.webp',
    source: 'Фото пользователя',
  },
  cheeseSverhtverdyyParmesanBrusok180: {
    name: 'Сыр сверхтвердый ПАРМЕЗАН 40% брусок 180 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-sverhtverdyy-parmesan-brusok-180g.webp',
    source: 'Фото пользователя',
  },
  cheeseDankeParmesan9MBrusok180: {
    name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 9 мес) брусок 180 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-parmesan-9m-brusok-180g.webp',
    source: 'Фото пользователя',
  },
  cheeseDankeParmesan6MBrusok180: {
    name: 'Сыр сверхтвердый DANKE Пармезан (срок созр. 6 мес) 40% брусок 180 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-parmesan-6m-brusok-180g.webp',
    source: 'Фото пользователя',
  },
  cheeseDankeParmesan3M180: {
    name: 'Сыр DANKE Пармезан 40% (срок созр 3 мес) 180 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-parmesan-3m-180g.webp',
    source: 'Фото пользователя',
  },
  cheeseDankeParmesan6MTermoupak180: {
    name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 6 мес) брусок 180 г термоупак',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-parmesan-6m-termoupak-180g.webp',
    source: 'Фото пользователя',
  },
  cheeseMolochnyyMirParmesanDeLux12M250: {
    name: 'Сыр Молочный мир Пармезан де Люкс выдержанный 12 месяцев 45% 250 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-parmesan-de-lux-12m-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseMolochnyyMirPrezidentskiy250: {
    name: 'Сыр Молочный мир Президентский 45% 250 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-prezidentskiy-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseMolochnyyMirParmesanDeLux9M250: {
    name: 'Сыр Молочный мир Пармезан де люкс 45% (9мес) 250 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-parmesan-de-lux-9m-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseMolochnyyMirGrodnenskayaVezhaGold250: {
    name: 'Сыр Молочный мир Гродненская Вежа Gold 45% 250 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-grodnenskaya-vezha-gold-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseMolochnyyMirKronesChernyyTryufel250: {
    name: 'Сыр Молочный мир Кронес с черным трюфелем 45% 250 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-krones-chernyy-tryufel-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseMolochnyyMirKronesBelyyTryufel250: {
    name: 'Сыр Молочный мир Кронес с белым трюфелем 45% 250 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-krones-belyy-tryufel-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseDankeParmesan9MBumUp180: {
    name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 9 мес) 180 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-parmesan-9m-bum-up-180g.webp',
    source: 'Фото пользователя',
  },
  cheeseDankeParmesan6MBumUp180: {
    name: 'Сыр сверхтвердый DANKE Пармезан 40% (срок созр 6 мес) 180 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-danke-parmesan-6m-bum-up-180g.webp',
    source: 'Фото пользователя',
  },
  cheeseMolochnyyMirGorodenPazhitnik250: {
    name: 'Сыр Молочный мир Городенъ с пажитником 45% 250 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-goroden-pazhitnik-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseMolochnyyMirGorodenKlyukva250: {
    name: 'Сыр Молочный мир Городень с клюквой 45% 250 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-goroden-klyukva-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseMolochnyyMirGoroden250: {
    name: 'Сыр Молочный мир Городень 45% 250 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-molochnyy-mir-goroden-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseBabushkinaKrynkaBeatrisGriby200: {
    name: 'Сыр ТМ"Бабушкина крынка" Беатрис с ароматом грибов 45% фас 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-babushkina-krynka-beatris-griby-200g.webp',
    source: 'Фото пользователя',
  },
  cheeseBabushkinaKrynkaChevre200: {
    name: 'Сыр ТМ"Бабушкина крынка" Chevre (шевр) с добавлением козьего молока 45% фас 200',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-babushkina-krynka-chevre-200g.webp',
    source: 'Фото пользователя',
  },
  cheeseBabushkinaKrynkaParmizanoDeLux200: {
    name: 'Сыр ТМ"Бабушкина крынка" Пармизано де Люкс 45% фас 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-babushkina-krynka-parmizano-de-lux-200g.webp',
    source: 'Фото пользователя',
  },
  cheeseBabushkinaKrynkaGraviieraPaprika200: {
    name: 'Сыр ТМ"Бабушкина крынка" Гравиера с паприкой 45% фас 200 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-babushkina-krynka-graviiera-paprika-200g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyPresidentSyrnayaKollektsiya140: {
    name: 'Сыр плавленый President Сырная Коллекция 45% 140 г сегмент',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-president-syrnaya-kollektsiya-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyPresidentKlassicheskayaKollektsiya140: {
    name: 'Сыр плавленый President Классическая Коллекция 45% 140 г сегмент',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-president-klassicheskaya-kollektsiya-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyPresidentSlivochnyy140: {
    name: 'Сыр плавленый President сливочный 45% 140 г сегмент',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-president-slivochnyy-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyCreamburgChetyreSyra130: {
    name: 'Сыр плавленый CREAMBURG Четыре Сыра 45% сегмент 130 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-creamburg-chetyre-syra-130g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyCreamburgSlivochnyy130: {
    name: 'Сыр плавленый CREAMBURG Сливочный 35% сегмент 130 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-creamburg-slivochnyy-130g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandAssortiSiyanie140: {
    name: 'Сыр плавленый Hochland Ассорти сияние сливочный с ветчиной и грибами 50% сегмент',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-assorti-siyanie-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandAssortiSlivochnyyBekon140: {
    name: 'Сыр плавленый Hochland Ассорти сливочный, бекон,томат и зелень, с ветчиной сегм',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-assorti-slivochnyy-bekon-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandSlivochnyy140: {
    name: 'Сыр плавленый Hochland сливочный 50% сегмент 140 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-slivochnyy-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandAssortiSGribami140: {
    name: 'Сыр плавленый Hochland Ассорти с грибами 50% сегмент 140 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-assorti-s-gribami-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandAssortiZheltoe140: {
    name: 'Сыр плавленый Hochland Ассорти желтое 50% сегмент 140 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-assorti-zheltoe-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandAssortiMyasnoe140: {
    name: 'Сыр плавленый Hochland Ассорти мясное 50% сегмент 140 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-assorti-myasnoe-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyPresidentChizburger150: {
    name: 'Сыр плавленый President Чизбургер 40% ломтевой 150 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-president-chizburger-150g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyPresidentSlivochnyyLomtevoy150: {
    name: 'Сыр плавленый President сливочный 40% ломтевой 150 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-president-slivochnyy-lomtevoy-150g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyPresidentMaasdam150: {
    name: 'Сыр плавленый President Маасдам 40% ломтевой 150 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-president-maasdam-150g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyCreamburgChedder140: {
    name: 'Сыр плавленый CREAMBURG Чеддер 45% 140 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-creamburg-chedder-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyCreamburgChetyreSyra140: {
    name: 'Сыр плавленый CREAMBURG Четыре Сыра 45% 140 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-creamburg-chetyre-syra-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyCreamburgSlivochnyy140: {
    name: 'Сыр плавленый CREAMBURG Сливочный 45% 140 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-creamburg-slivochnyy-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandSendvich150: {
    name: 'Сыр плавленый Hochland СЭНДВИЧ ломтевой 45% 150 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-sendvich-150g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandSVetchinoy150: {
    name: 'Сыр плавленый Hochland С ВЕТЧИНОЙ ломтевой 45% 150 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-s-vetchinoy-150g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandAssortiLomtevoy150: {
    name: 'Сыр плавленый Hochland ассорти ломтевой 45% 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-assorti-lomtevoy-150g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyHochlandChizburgerLomtevoy150: {
    name: 'Сыр плавленый Hochland чизбургер 45% ломтевой 150 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-hochland-chizburger-lomtevoy-150g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyVitakoSVetchinoy130: {
    name: 'Сыр плавленый Витако с ветчиной 45% ломтики 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-vitako-s-vetchinoy-130g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyVitakoSlivochnyy130: {
    name: 'Сыр плавленый Витако Сливочный 45% ломтики 130 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-vitako-slivochnyy-130g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyVitakoBurgerSlivochnyy200: {
    name: 'Сыр плавленый Витако Burger сливочный 45% 200 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-vitako-burger-slivochnyy-200g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyBurgerChedder200: {
    name: 'Сыр плавленый BURGER Чеддер 45% 200 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-burger-chedder-200g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyPresidentRoyalBleu125: {
    name: 'Сыр мягкий President Royal bleu с голубой плесенью 55% 125 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-president-royal-bleu-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseGalbaniBlueCheese125: {
    name: 'Сыр Galbani с голубой плесенью 62% 125 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-galbani-blue-cheese-125g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseMozerBlueCheese100: {
    name: 'Сыр Mozer с голубой благородной плесенью 50% 100 г газул',
    src:
      import.meta.env.BASE_URL + 'products/cheese-mozer-blue-cheese-100g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseRokfortiBlueCheese130: {
    name: 'Сыр Рокфорти с голубой плесенью 55% 130 г газул',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-rokforti-blue-cheese-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  cheeseTemplierBlueCheese130: {
    name: 'Сыр TEMPLIER с голубой плесенью 55% 130 г газул',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-templier-blue-cheese-130g.webp',
    source:
      'https://green-dostavka.by/catalog/molochnye-produkty-syr-yajca/syry/syry-sychuzhnye-tverdye-polutverdye',
  },
  yogurtErmigHyperHighProteinKlubnika160: {
    name: 'Йогурт Эрмиг HYPER HIGH PROTEIN клубника без лактозы обогащен белком 0,4% 160 г п',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-ermig-hyper-high-protein-klubnika-160g.webp',
    source: 'Фото пользователя',
  },
  yogurtErmigHyperHighProteinMango160: {
    name: 'Йогурт Эрмиг HYPER HIGH PROTEIN манго без лактозы обогащен белком 0,4% 160 г п ст',
    src:
      import.meta.env.BASE_URL +
      'products/yogurt-ermig-hyper-high-protein-mango-160g.webp',
    source: 'Фото пользователя',
  },
  pudingErmanHyperHighProteinKaramele: {
    name: 'Пудинг Эрман HYPER HIGH PROTEIN со вкусом карамели без лактозы обогащен белком 1%',
    src:
      import.meta.env.BASE_URL +
      'products/puding-erman-hyper-high-protein-karamele.webp',
    source: 'Фото пользователя',
  },
  pudingErmanHyperHighProteinVanil: {
    name: 'Пудинг Эрман HYPER HIGH PROTEIN со вкусом ванили без лактозы обогащен белком 1,5%',
    src:
      import.meta.env.BASE_URL +
      'products/puding-erman-hyper-high-protein-vanil.webp',
    source: 'Фото пользователя',
  },
  pudingErmanHyperHighProteinShokolad: {
    name: 'Пудинг Эрман HYPER HIGH PROTEIN со вкусом шоколада без лактозы обогащен белком 1%',
    src:
      import.meta.env.BASE_URL +
      'products/puding-erman-hyper-high-protein-shokolad.webp',
    source: 'Фото пользователя',
  },
  cheeseVesovoySuluguniSavushkinProdukt: {
    name: 'Сыр весовой Сулугуни Савушкин продукт',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-vesovoy-suluguni-savushkin-produkt.webp',
    source: 'Фото пользователя',
  },
  cheesePolutterdyyBonfestoSuluguni200: {
    name: 'Сыр полутвердый Bonfesto Сулугуни 40% 200 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-bonfesto-suluguni-200g.webp',
    source: 'Фото пользователя',
  },
  cheesePolutterdyyBonfestoMotsarellaPizza250: {
    name: 'Сыр полутвердый Bonfesto Моцарелла Пицца 40% 250 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-bonfesto-motsarella-pizza-250g.webp',
    source: 'Фото пользователя',
  },
  cheesePolutterdyyBonfestoMotsarellaPizza370: {
    name: 'Сыр полутвердый Bonfesto Моцарелла Пицца 40% 370 г пленка',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-bonfesto-motsarella-pizza-370g.webp',
    source: 'Фото пользователя',
  },
  cheeseVesovoyHomeCheeseSuluguni1Kg: {
    name: 'Сыр Home Cheese Сулугуни 40% фас вес 1 кг',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-vesovoy-home-cheese-suluguni-1kg.webp',
    source: 'Фото пользователя',
  },
  cheeseVesovoyHomeCheeseMotsarellaGold1Kg: {
    name: 'Сыр Home Cheese Моцарелла Голд 40% фас вес 1 кг',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-vesovoy-home-cheese-motsarella-gold-1kg.webp',
    source: 'Фото пользователя',
  },
  cheeseVesovoyHomeCheeseLambriKlassicheskiy1Kg: {
    name: 'Сыр Home Cheese Ламбри классический 45% фас вес 1 кг в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-vesovoy-home-cheese-lambri-klassicheskiy-1kg.webp',
    source: 'Фото пользователя',
  },
  cheeseVesovoyHomeCheeseLombreeLegkiy1Kg: {
    name: 'Сыр Home Cheese Lombree легкий 30% фас вес 1 кг в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-vesovoy-home-cheese-lombree-legkiy-1kg.webp',
    source: 'Фото пользователя',
  },
  cheeseVesovoyLandersSuluguni400: {
    name: 'Сыр Landers Сулугуни 40% 400 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-vesovoy-landers-suluguni-400g.webp',
    source: 'Фото пользователя',
  },
  cheeseVesovoyLandersMotsarellaGold400: {
    name: 'Сыр Landers Моцарелла Голд 40% 400 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-vesovoy-landers-motsarella-gold-400g.webp',
    source: 'Фото пользователя',
  },
  cheeseVesovoyLandersSuluguni200: {
    name: 'Сыр Landers Сулугуни 40% 200 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-vesovoy-landers-suluguni-200g.webp',
    source: 'Фото пользователя',
  },
  cheesePolutterdyyVerkhniyLugSuluguni240: {
    name: 'Сыр полутвердый Верхний луг Сулугуни 40% 240 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-polutterdyy-verkhniy-lug-suluguni-240g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyUdachnyyVyborAdygeyskiy1Kg: {
    name: 'Сыр мягкий Удачный выбор Адыгейский 45% фас вес 1 кг в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-udachnyy-vybor-adygeyskiy-1kg.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyVerkhniyLugRikotta180: {
    name: 'Сыр мягкий Верхний луг Рикотта 50% 180 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-verkhniy-lug-rikotta-180g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyVerkhniyLugAdygeyskiyLegkiy310: {
    name: 'Сыр мягкий Верхний луг Адыгейский-легкий 12% 310 г в уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-verkhniy-lug-adygeyskiy-legkiy-310g.webp',
    source: 'Фото пользователя',
  },
  cheeseMyagkiyGalbaniRikotta230: {
    name: 'Сыр мягкий Galbani РИКОТТА 34% 230 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-myagkiy-galbani-rikotta-230g.webp',
    source: 'Фото пользователя',
  },
  cheeseGalbaniStrachatella250: {
    name: 'Сыр Galbani Страчателла 52% 250 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-galbani-strachatella-250g.webp',
    source: 'Фото пользователя',
  },
  cheeseGalbaniBurrata200: {
    name: 'Сыр Galbani Буррата 50% 200 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-galbani-burrata-200g.webp',
    source: 'Фото пользователя',
  },
  cheeseGalbaniBurrataMini125: {
    name: 'Сыр Galbani Буррата Мини 50% 125 г пл ст',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-galbani-burrata-mini-125g.webp',
    source: 'Фото пользователя',
  },
  cheeseUmalatSuluguni120: {
    name: 'Сыр Умалат Сулугуни 45% 120 г полим уп',
    src:
      import.meta.env.BASE_URL + 'products/cheese-umalat-suluguni-120g.webp',
    source: 'Фото пользователя',
  },
  cheeseUnagrandeMotsarellaProteinovyyBezLaktozy120: {
    name: 'Сыр UNAGRANDE Моцарелла протеиновый без лактозы 35% 120 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-unagrande-motsarella-proteinovyy-bez-laktozy-120g.webp',
    source: 'Фото пользователя',
  },
  cheeseBondjornoMotsarella120: {
    name: 'Сыр Бонджорно Моцарелла 45% 120 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-bondjorno-motsarella-120g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyAlantal62Shokoladnyy140: {
    name: 'Сыр плавленый Аланталь №62 шоколадный 40% батончик 140 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-alantal-62-shokoladnyy-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyAlantal60Slivochnyy140: {
    name: 'Сыр плавленый Аланталь №60 сливочный 40% батончик 140 г бум уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-alantal-60-slivochnyy-140g.webp',
    source: 'Фото пользователя',
  },
  cheesePlavlenyyAlantal65Kopchenyy140: {
    name: 'Сыр плавленый Аланталь №65 копченый 40% батончик 140 г полим уп',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-plavlenyy-alantal-65-kopchenyy-140g.webp',
    source: 'Фото пользователя',
  },
  cheeseSukhoyPostavyGorodokCheeseBallsKopchenayaPaprika: {
    name: 'Сыр сухой Поставы городок Сырные шарики Cheese balls с копченой паприкой солен',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-sukhoy-postavy-gorodok-cheese-balls-kopchenaya-paprika.webp',
    source: 'Фото пользователя',
  },
  cheeseSukhoyPostavyGorodokCheeseBallsLukRepchatyy: {
    name: 'Сыр сухой Поставы городок Сырные шарики Cheese balls с луком репчатым солен 43%',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-sukhoy-postavy-gorodok-cheese-balls-luk-rechatyy.webp',
    source: 'Фото пользователя',
  },
  cheeseSukhoyPostavyGorodokCheeseBallsChesnok: {
    name: 'Сыр сухой Поставы городок Сырные шарики Cheese balls с чесноком солен 43% 75 г',
    src:
      import.meta.env.BASE_URL +
      'products/cheese-sukhoy-postavy-gorodok-cheese-balls-chesnok.webp',
    source: 'Фото пользователя',
  },
}
