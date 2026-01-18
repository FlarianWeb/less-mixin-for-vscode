export interface MixinParameter {
	name: string;
	type: string;
	description: string;
}

export interface Mixin {
	name: string;
	category: string;
	description: string;
	parameters?: MixinParameter[];
	documentation: string;
	snippet?: string;
}

export const mixinsData: Mixin[] = [
	// Layout mixins
	{
		name: 'aspect',
		category: 'layout',
		description: 'Устанавливает соотношение сторон элемента',
		parameters: [{ name: 'ratio', type: 'number | auto', description: 'Соотношение сторон' }],
		documentation: 'Устанавливает соотношение сторон элемента (ширина/высота). Полезно для создания адаптивных контейнеров.',
		snippet: '.aspect(${1:16 / 9});'
	},
	{
		name: 'aspect-square',
		category: 'layout',
		description: 'Квадратное соотношение сторон 1:1',
		documentation: 'Устанавливает квадратное соотношение сторон (1:1).',
		snippet: '.aspect-square();'
	},
	{
		name: 'aspect-video',
		category: 'layout',
		description: 'Видео соотношение сторон 16:9',
		documentation: 'Устанавливает соотношение сторон для видео (16:9, использует CSS переменную).',
		snippet: '.aspect-video();'
	},
	{
		name: 'display',
		category: 'layout',
		description: 'Устанавливает тип отображения элемента',
		parameters: [{ name: 'value', type: 'block | inline | flex | grid | none | ...', description: 'Тип отображения' }],
		documentation: 'Устанавливает тип отображения элемента.',
		snippet: '.display(${1:block});'
	},
	{
		name: 'block',
		category: 'layout',
		description: 'display: block',
		documentation: 'Устанавливает блочное отображение элемента.',
		snippet: '.block();'
	},
	{
		name: 'inline-block',
		category: 'layout',
		description: 'display: inline-block',
		documentation: 'Устанавливает строчно-блочное отображение элемента.',
		snippet: '.inline-block();'
	},
	{
		name: 'flex',
		category: 'layout',
		description: 'display: flex',
		documentation: 'Создаёт flex-контейнер.',
		snippet: '.flex();'
	},
	{
		name: 'inline-flex',
		category: 'layout',
		description: 'display: inline-flex',
		documentation: 'Создаёт строчный flex-контейнер.',
		snippet: '.inline-flex();'
	},
	{
		name: 'grid',
		category: 'layout',
		description: 'display: grid',
		documentation: 'Создаёт grid-контейнер.',
		snippet: '.grid();'
	},
	{
		name: 'inline-grid',
		category: 'layout',
		description: 'display: inline-grid',
		documentation: 'Создаёт строчный grid-контейнер.',
		snippet: '.inline-grid();'
	},
	{
		name: 'hidden',
		category: 'layout',
		description: 'display: none',
		documentation: 'Полностью скрывает элемент.',
		snippet: '.hidden();'
	},
	{
		name: 'position',
		category: 'layout',
		description: 'Устанавливает метод позиционирования',
		parameters: [{ name: 'value', type: 'static | relative | absolute | fixed | sticky', description: 'Метод позиционирования' }],
		documentation: 'Определяет метод позиционирования элемента.',
		snippet: '.position(${1:relative});'
	},
	{
		name: 'static',
		category: 'layout',
		description: 'position: static',
		documentation: 'Статичное позиционирование (по умолчанию).',
		snippet: '.static();'
	},
	{
		name: 'relative',
		category: 'layout',
		description: 'position: relative',
		documentation: 'Относительное позиционирование.',
		snippet: '.relative();'
	},
	{
		name: 'absolute',
		category: 'layout',
		description: 'position: absolute',
		documentation: 'Абсолютное позиционирование.',
		snippet: '.absolute();'
	},
	{
		name: 'fixed',
		category: 'layout',
		description: 'position: fixed',
		documentation: 'Фиксированное позиционирование относительно viewport.',
		snippet: '.fixed();'
	},
	{
		name: 'sticky',
		category: 'layout',
		description: 'position: sticky',
		documentation: 'Липкое позиционирование (гибрид relative и fixed).',
		snippet: '.sticky();'
	},
	{
		name: 'overflow',
		category: 'layout',
		description: 'Управляет переполнением содержимого',
		parameters: [{ name: 'value', type: 'auto | hidden | visible | scroll | clip', description: 'Поведение переполнения' }],
		documentation: 'Определяет поведение при переполнении содержимого.',
		snippet: '.overflow(${1:auto});'
	},
	{
		name: 'overflow-auto',
		category: 'layout',
		description: 'overflow: auto',
		documentation: 'Прокрутка появляется при необходимости.',
		snippet: '.overflow-auto();'
	},
	{
		name: 'overflow-hidden',
		category: 'layout',
		description: 'overflow: hidden',
		documentation: 'Скрывает переполняющее содержимое.',
		snippet: '.overflow-hidden();'
	},

	// Flexbox mixins
	{
		name: 'flex-direction',
		category: 'flexbox',
		description: 'Направление главной оси flex-контейнера',
		parameters: [{ name: 'value', type: 'row | row-reverse | column | column-reverse', description: 'Направление' }],
		documentation: 'Определяет направление главной оси flex-контейнера.',
		snippet: '.flex-direction(${1:row});'
	},
	{
		name: 'flex-row',
		category: 'flexbox',
		description: 'flex-direction: row',
		documentation: 'Горизонтальное направление слева направо (по умолчанию).',
		snippet: '.flex-row();'
	},
	{
		name: 'flex-col',
		category: 'flexbox',
		description: 'flex-direction: column',
		documentation: 'Вертикальное направление сверху вниз.',
		snippet: '.flex-col();'
	},
	{
		name: 'flex-row-reverse',
		category: 'flexbox',
		description: 'flex-direction: row-reverse',
		documentation: 'Горизонтальное направление справа налево.',
		snippet: '.flex-row-reverse();'
	},
	{
		name: 'flex-col-reverse',
		category: 'flexbox',
		description: 'flex-direction: column-reverse',
		documentation: 'Вертикальное направление снизу вверх.',
		snippet: '.flex-col-reverse();'
	},
	{
		name: 'flex-wrap',
		category: 'flexbox',
		description: 'Управляет переносом flex-элементов',
		parameters: [{ name: 'value', type: 'nowrap | wrap | wrap-reverse', description: 'Режим переноса' }],
		documentation: 'Определяет перенос flex-элементов на новую строку.',
		snippet: '.flex-wrap(${1:wrap});'
	},
	{
		name: 'flex-nowrap',
		category: 'flexbox',
		description: 'flex-wrap: nowrap',
		documentation: 'Все элементы в одну линию (по умолчанию).',
		snippet: '.flex-nowrap();'
	},
	{
		name: 'flex-grow',
		category: 'flexbox',
		description: 'Коэффициент роста flex-элемента',
		parameters: [{ name: 'value', type: 'number', description: 'Коэффициент роста' }],
		documentation: 'Определяет способность flex-элемента расти.',
		snippet: '.flex-grow(${1:1});'
	},
	{
		name: 'grow',
		category: 'flexbox',
		description: 'flex-grow: 1',
		documentation: 'Элемент может расти.',
		snippet: '.grow();'
	},
	{
		name: 'grow-0',
		category: 'flexbox',
		description: 'flex-grow: 0',
		documentation: 'Элемент не может расти (по умолчанию).',
		snippet: '.grow-0();'
	},
	{
		name: 'flex-shrink',
		category: 'flexbox',
		description: 'Коэффициент сжатия flex-элемента',
		parameters: [{ name: 'value', type: 'number', description: 'Коэффициент сжатия' }],
		documentation: 'Определяет способность flex-элемента сжиматься.',
		snippet: '.flex-shrink(${1:1});'
	},
	{
		name: 'shrink',
		category: 'flexbox',
		description: 'flex-shrink: 1',
		documentation: 'Элемент может сжиматься (по умолчанию).',
		snippet: '.shrink();'
	},
	{
		name: 'shrink-0',
		category: 'flexbox',
		description: 'flex-shrink: 0',
		documentation: 'Элемент не может сжиматься.',
		snippet: '.shrink-0();'
	},
	{
		name: 'order',
		category: 'flexbox',
		description: 'Порядок отображения элемента',
		parameters: [{ name: 'value', type: 'number', description: 'Порядковый номер' }],
		documentation: 'Определяет порядок отображения flex/grid элемента.',
		snippet: '.order(${1:0});'
	},
	{
		name: 'order-first',
		category: 'flexbox',
		description: 'order: -9999',
		documentation: 'Переместить элемент в начало.',
		snippet: '.order-first();'
	},
	{
		name: 'order-last',
		category: 'flexbox',
		description: 'order: 9999',
		documentation: 'Переместить элемент в конец.',
		snippet: '.order-last();'
	},
	{
		name: 'order-none',
		category: 'flexbox',
		description: 'order: 0',
		documentation: 'Обычный порядок (по умолчанию).',
		snippet: '.order-none();'
	},

	// Grid mixins
	{
		name: 'grid-template-columns',
		category: 'grid',
		description: 'Определяет колонки grid-сетки',
		parameters: [{ name: 'value', type: 'string', description: 'Определение колонок' }],
		documentation: 'Определяет количество и размеры колонок в grid-сетке.',
		snippet: '.grid-template-columns(${1:repeat(3\\, 1fr)});'
	},
	{
		name: 'grid-cols-1',
		category: 'grid',
		description: 'grid-template-columns: repeat(1, minmax(0, 1fr))',
		documentation: '1 равная колонка.',
		snippet: '.grid-cols-1();'
	},
	{
		name: 'grid-cols-2',
		category: 'grid',
		description: 'grid-template-columns: repeat(2, minmax(0, 1fr))',
		documentation: '2 равные колонки.',
		snippet: '.grid-cols-2();'
	},
	{
		name: 'grid-cols-3',
		category: 'grid',
		description: 'grid-template-columns: repeat(3, minmax(0, 1fr))',
		documentation: '3 равные колонки.',
		snippet: '.grid-cols-3();'
	},
	{
		name: 'grid-cols-4',
		category: 'grid',
		description: 'grid-template-columns: repeat(4, minmax(0, 1fr))',
		documentation: '4 равные колонки.',
		snippet: '.grid-cols-4();'
	},
	{
		name: 'grid-template-rows',
		category: 'grid',
		description: 'Определяет ряды grid-сетки',
		parameters: [{ name: 'value', type: 'string', description: 'Определение рядов' }],
		documentation: 'Определяет количество и размеры рядов в grid-сетке.',
		snippet: '.grid-template-rows(${1:repeat(3\\, 1fr)});'
	},
	{
		name: 'grid-rows-1',
		category: 'grid',
		description: 'grid-template-rows: repeat(1, minmax(0, 1fr))',
		documentation: '1 равный ряд.',
		snippet: '.grid-rows-1();'
	},
	{
		name: 'grid-rows-2',
		category: 'grid',
		description: 'grid-template-rows: repeat(2, minmax(0, 1fr))',
		documentation: '2 равных ряда.',
		snippet: '.grid-rows-2();'
	},
	{
		name: 'grid-rows-3',
		category: 'grid',
		description: 'grid-template-rows: repeat(3, minmax(0, 1fr))',
		documentation: '3 равных ряда.',
		snippet: '.grid-rows-3();'
	},
	{
		name: 'grid-auto-flow',
		category: 'grid',
		description: 'Алгоритм автоматического размещения',
		parameters: [{ name: 'value', type: 'row | column | dense | row dense | column dense', description: 'Алгоритм' }],
		documentation: 'Определяет алгоритм автоматического размещения grid-элементов.',
		snippet: '.grid-auto-flow(${1:row});'
	},
	{
		name: 'grid-flow-row',
		category: 'grid',
		description: 'grid-auto-flow: row',
		documentation: 'Размещать по рядам (по умолчанию).',
		snippet: '.grid-flow-row();'
	},
	{
		name: 'grid-flow-col',
		category: 'grid',
		description: 'grid-auto-flow: column',
		documentation: 'Размещать по колонкам.',
		snippet: '.grid-flow-col();'
	},
	{
		name: 'col-span-1',
		category: 'grid',
		description: 'grid-column: span 1 / span 1',
		documentation: 'Занять 1 колонку.',
		snippet: '.col-span-1();'
	},
	{
		name: 'col-span-2',
		category: 'grid',
		description: 'grid-column: span 2 / span 2',
		documentation: 'Занять 2 колонки.',
		snippet: '.col-span-2();'
	},
	{
		name: 'col-span-full',
		category: 'grid',
		description: 'grid-column: 1 / -1',
		documentation: 'Занять все колонки.',
		snippet: '.col-span-full();'
	},

	// Spacing mixins
	{
		name: 'gap',
		category: 'spacing',
		description: 'Промежутки между элементами',
		parameters: [{ name: 'value', type: 'length', description: 'Размер промежутка' }],
		documentation: 'Определяет промежутки между элементами в flex/grid контейнере.',
		snippet: '.gap(${1:16px});'
	},
	{
		name: 'gap-x',
		category: 'spacing',
		description: 'Горизонтальный промежуток',
		parameters: [{ name: 'value', type: 'length', description: 'Размер промежутка' }],
		documentation: 'Промежуток между колонками (column-gap).',
		snippet: '.gap-x(${1:16px});'
	},
	{
		name: 'gap-y',
		category: 'spacing',
		description: 'Вертикальный промежуток',
		parameters: [{ name: 'value', type: 'length', description: 'Размер промежутка' }],
		documentation: 'Промежуток между рядами (row-gap).',
		snippet: '.gap-y(${1:16px});'
	},

	// Alignment mixins
	{
		name: 'justify-content',
		category: 'alignment',
		description: 'Выравнивание по главной оси',
		parameters: [{ name: 'value', type: 'flex-start | center | space-between | ...', description: 'Режим выравнивания' }],
		documentation: 'Выравнивает содержимое контейнера по главной оси.',
		snippet: '.justify-content(${1:center});'
	},
	{
		name: 'justify-start',
		category: 'alignment',
		description: 'justify-content: flex-start',
		documentation: 'Выравнивание к началу главной оси.',
		snippet: '.justify-start();'
	},
	{
		name: 'justify-center',
		category: 'alignment',
		description: 'justify-content: center',
		documentation: 'Выравнивание по центру главной оси.',
		snippet: '.justify-center();'
	},
	{
		name: 'justify-between',
		category: 'alignment',
		description: 'justify-content: space-between',
		documentation: 'Равномерное распределение с прижатием к краям.',
		snippet: '.justify-between();'
	},
	{
		name: 'justify-around',
		category: 'alignment',
		description: 'justify-content: space-around',
		documentation: 'Равномерное распределение с отступами вокруг.',
		snippet: '.justify-around();'
	},
	{
		name: 'justify-evenly',
		category: 'alignment',
		description: 'justify-content: space-evenly',
		documentation: 'Равномерное распределение с одинаковыми отступами.',
		snippet: '.justify-evenly();'
	},
	{
		name: 'align-items',
		category: 'alignment',
		description: 'Выравнивание по поперечной оси',
		parameters: [{ name: 'value', type: 'flex-start | center | stretch | ...', description: 'Режим выравнивания' }],
		documentation: 'Выравнивает элементы по поперечной оси.',
		snippet: '.align-items(${1:center});'
	},
	{
		name: 'items-start',
		category: 'alignment',
		description: 'align-items: flex-start',
		documentation: 'Выравнивание к началу поперечной оси.',
		snippet: '.items-start();'
	},
	{
		name: 'items-center',
		category: 'alignment',
		description: 'align-items: center',
		documentation: 'Выравнивание по центру поперечной оси.',
		snippet: '.items-center();'
	},
	{
		name: 'items-end',
		category: 'alignment',
		description: 'align-items: flex-end',
		documentation: 'Выравнивание к концу поперечной оси.',
		snippet: '.items-end();'
	},
	{
		name: 'items-stretch',
		category: 'alignment',
		description: 'align-items: stretch',
		documentation: 'Растягивание для заполнения (по умолчанию).',
		snippet: '.items-stretch();'
	},
	{
		name: 'place-items-center',
		category: 'alignment',
		description: 'place-items: center',
		documentation: 'Центрирование элементов по обеим осям.',
		snippet: '.place-items-center();'
	},
	{
		name: 'place-content-center',
		category: 'alignment',
		description: 'place-content: center',
		documentation: 'Центрирование содержимого по обеим осям.',
		snippet: '.place-content-center();'
	}
];
