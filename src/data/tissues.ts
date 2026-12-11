export type TissueId = 'epithelial' | 'connective' | 'muscle' | 'nervous';

export interface SimpleTissue {
  id: TissueId;
  name: string;
  shortName: string;
  accentHex: string;
  slideImage: string;
  mainFunction: string;
  howItLooks: string;
  whereFound: string;
  examples: string[];
  interestingFact: string;
}

export const TISSUES: Record<TissueId, SimpleTissue> = {
  epithelial: {
    id: 'epithelial',
    name: 'Епітеліальна тканина',
    shortName: 'Епітеліальна',
    accentHex: '#C2416E',
    slideImage: '/src/assets/images/tissue_epithelial_slide_1796923870081.jpg',
    mainFunction: 'Захищає тіло зовні, вистилає органи всередині та виділяє різні речовини (піт, слину, слиз).',
    howItLooks: 'Клітини дуже щільно притиснуті одна до одної, як цеглинки в стіні. Між ними майже немає проміжків, а ще вони дуже швидко відновлюються.',
    whereFound: 'Верхній шар шкіри, ротова порожнина, стінки шлунка, дихальні шляхи та залози.',
    examples: ['Шкіра (епідерміс)', 'Слизова носа і трахеї', 'Слинні та потові залози'],
    interestingFact: 'Верхній шар нашої шкіри повністю оновлюється приблизно раз на місяць.',
  },
  connective: {
    id: 'connective',
    name: 'Сполучна тканина',
    shortName: 'Сполучна',
    accentHex: '#0D9488',
    slideImage: '/src/assets/images/tissue_connective_slide_1796923870951.jpg',
    mainFunction: 'Тримає все тіло разом, дає опору, запасає енергію та переносить кисень і поживні речовини.',
    howItLooks: 'Клітин тут менше, зате дуже багато міжклітинної речовини. Вона може бути твердою (як у кістках), пружною (як у хрящах) або рідкою (як кров).',
    whereFound: 'Кістки, суглоби, зв’язки, підшкірний жир і кровоносні судини по всьому тілу.',
    examples: ['Кістки та хрящі', 'Кров і лімфа', 'Жирова тканина і зв’язки'],
    interestingFact: 'Кров — це теж сполучна тканина, просто її міжклітинна речовина (плазма) рідка.',
  },
  muscle: {
    id: 'muscle',
    name: 'М’язова тканина',
    shortName: 'М’язова',
    accentHex: '#C26D1F',
    slideImage: '/src/assets/images/tissue_muscle_slide_1796923869496.jpg',
    mainFunction: 'Здатна скорочуватися і розслаблятися, завдяки чому ми рухаємося, дихаємо, а серце качає кров.',
    howItLooks: 'Складається з довгих витягнутих клітин — волокон. Буває посмугованою (скелетні м’язи й серце) та гладкою (стінки шлунка і судин).',
    whereFound: 'М’язи рук, ніг і спини, стінка серця, шлунок, кишечник та стінки судин.',
    examples: ['Скелетні м’язи (керуємо самі)', 'Серцевий м’яз (б’ється сам)', 'Гладкі м’язи шлунка'],
    interestingFact: 'Серцевий м’яз робить приблизно 100 тисяч скорочень за один день і ніколи не втомлюється.',
  },
  nervous: {
    id: 'nervous',
    name: 'Нервова тканина',
    shortName: 'Нервова',
    accentHex: '#3B5BDB',
    slideImage: '/src/assets/images/tissue_nervous_slide_1796923869496.jpg',
    mainFunction: 'Сприймає подразнення, миттєво передає електричні сигнали й керує роботою всіх інших органів.',
    howItLooks: 'Складається з нейронів — клітин із зірчастим тілом, короткими відростками (дендритами) та одним довгим відростком (аксоном).',
    whereFound: 'Головний мозок, спинний мозок і нерви, що пронизують усе тіло.',
    examples: ['Головний мозок', 'Спинний мозок', 'Периферичні нерви'],
    interestingFact: 'Нервовий сигнал може летіти по нашому тілу зі швидкістю понад 100 метрів за секунду.',
  },
};

export const TISSUE_LIST: SimpleTissue[] = [
  TISSUES.epithelial,
  TISSUES.connective,
  TISSUES.muscle,
  TISSUES.nervous,
];
