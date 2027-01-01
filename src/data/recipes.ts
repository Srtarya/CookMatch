import type { Recipe } from './types'

/**
 * Recetas reales de María (batch cooking, 4 raciones).
 * Cantidades y pasos tal cual de su recetario; líquidos en ml.
 */
export const recipes: Recipe[] = [
  {
    id: 'pollo-curry-yogur-miel',
    title: 'Pollo al curry con yogur griego y miel',
    summary:
      'Salsa cremosa y especiada con cebolla morada pochada, un toque de miel y yogur griego añadido al final.',
    servings: 4,
    mostCooked: true,
    mainIngredients: ['pollo', 'cebolla', 'ajo', 'curry', 'miel', 'queso crema', 'yogur griego', 'lima'],
    ingredients: [
      '900 g de pechuga de pollo en tacos',
      '1 cucharadita de sal',
      '1/2 cucharadita de pimienta molida',
      '1/2 cucharadita de ajo en polvo',
      '2 cucharadas de curry en polvo (1 cucharadita va al pollo)',
      '2 cucharadas de aceite de oliva',
      '2 cebollas moradas medianas, en juliana fina',
      '3 dientes de ajo fresco, picados',
      '1 cucharadita de comino molido',
      '1/2 cucharadita de jengibre molido',
      '1 cucharadita de miel',
      '150 ml de agua',
      '50 g de queso crema light',
      '125 g de yogur griego natural (1 unidad), a temperatura ambiente',
      'Opcional: ralladura de 1/2 lima y 1-2 cucharaditas de zumo',
    ],
    steps: [
      {
        title: 'Sazonar el pollo',
        detail:
          'Mezcla el pollo con la sal, la pimienta, el ajo en polvo y 1 cucharadita del curry. Saca el yogur de la nevera para que se atempere.',
        ingredients: ['900 g de pechuga de pollo en tacos', 'Sal, pimienta, ajo en polvo y 1 cucharadita de curry'],
      },
      {
        title: 'Dorar el pollo',
        detail:
          'Calienta la mitad del aceite a fuego fuerte y dora el pollo por tandas, sin amontonarlo. Solo tiene que coger color, no hacerse del todo. Sácalo y resérvalo.',
        ingredients: ['1 cucharada de aceite de oliva'],
        timerMinutes: 6,
      },
      {
        title: 'Pochar la cebolla',
        detail:
          'En la misma sartén, con el resto del aceite y a fuego medio, pocha la cebolla con una pizca de sal hasta que esté muy blanda y casi dorada.',
        ingredients: ['2 cebollas moradas medianas, en juliana fina', '1 cucharada de aceite de oliva'],
        timerMinutes: 10,
      },
      {
        title: 'Añadir el ajo',
        detail: 'Añade el ajo y remueve hasta que huela, sin que se queme.',
        ingredients: ['3 dientes de ajo fresco, picados'],
        timerMinutes: 1,
      },
      {
        title: 'Tostar las especias',
        detail:
          'Añade el resto del curry, el comino y el jengibre. Remueve para que se tuesten con el aceite. Aquí está la mayor parte del sabor.',
        ingredients: ['Curry restante', '1 cucharadita de comino molido', '1/2 cucharadita de jengibre molido'],
        timerMinutes: 1,
      },
      {
        title: 'Base de la salsa',
        detail:
          'Vierte el agua y la miel, raspa el fondo de la sartén y deja reducir a fuego medio. Si quieres la salsa más espesa y lisa, tritura parte de la cebolla con la batidora (fuera del fuego).',
        ingredients: ['150 ml de agua', '1 cucharadita de miel'],
        timerMinutes: 4,
      },
      {
        title: 'Terminar el pollo',
        detail: 'Vuelve a echar el pollo con sus jugos, tapa y cocina a fuego medio-bajo hasta que esté hecho por dentro.',
        timerMinutes: 6,
      },
      {
        title: 'Queso crema',
        detail: 'Baja el fuego al mínimo y deshaz el queso crema en la salsa.',
        ingredients: ['50 g de queso crema light'],
      },
      {
        title: 'Yogur fuera del fuego',
        detail:
          'Apaga el fuego. Mezcla el yogur con dos cucharadas de salsa caliente en un bol y luego incorpóralo a la sartén removiendo. No lo dejes hervir. Prueba, ajusta de sal y, si quieres, termina con la ralladura y el zumo de lima.',
        ingredients: ['125 g de yogur griego natural, a temperatura ambiente', 'Opcional: ralladura y zumo de 1/2 lima'],
      },
    ],
    notes: [
      'Si la salsa te parece muy líquida, redúcela sin tapa antes de añadir el queso crema y el yogur.',
      'Si el yogur hierve se corta: solo cambia la textura, no el sabor. Recalienta a potencia media.',
    ],
  },
  {
    id: 'pollo-satay',
    title: 'Pollo satay con salsa de cacahuete, soja y lima',
    summary: 'Salsa lisa de cacahuete de estilo tailandés, con soja, miel y lima, y las verduras trituradas dentro.',
    servings: 4,
    mainIngredients: ['pollo', 'soja', 'curry', 'cacahuete', 'leche', 'miel', 'cebolla', 'zanahoria', 'ajo', 'lima'],
    ingredients: [
      '900 g de pechuga de pollo en tacos',
      '4 cucharadas de salsa de soja',
      '1/2 cucharadita de ajo en polvo',
      '1/2 cucharadita de pimienta molida',
      '1 1/2 cucharaditas de curry en polvo',
      '6 cucharadas de cacahuete en polvo desgrasado',
      '250 ml de leche desnatada',
      '1 cucharada de miel',
      '2 cucharadas de aceite de oliva',
      '1 cebolla mediana en brunoise (vale congelada)',
      '2 zanahorias ralladas',
      '3 dientes de ajo fresco, picados',
      '1/2 cucharadita de jengibre molido',
      '1 lima (zumo y ralladura)',
    ],
    steps: [
      {
        title: 'Marinar el pollo',
        detail: 'Mezcla el pollo con 1 cucharada de la soja, el ajo en polvo, la pimienta y 1/2 cucharadita del curry.',
        ingredients: ['900 g de pechuga de pollo en tacos', '1 cucharada de salsa de soja'],
      },
      {
        title: 'Preparar la salsa',
        detail: 'En un bol, mezcla el cacahuete en polvo con la leche, el resto de la soja y la miel hasta que no queden grumos.',
        ingredients: ['6 cucharadas de cacahuete en polvo desgrasado', '250 ml de leche desnatada', '3 cucharadas de salsa de soja', '1 cucharada de miel'],
      },
      { title: 'Dorar el pollo', detail: 'Calienta la mitad del aceite a fuego fuerte y dora el pollo por tandas. Sácalo y resérvalo.', timerMinutes: 6 },
      {
        title: 'Saltear la cebolla',
        detail: 'Con el resto del aceite, echa la cebolla directamente congelada y saltéala a fuego medio hasta que se evapore el agua y esté blanda.',
        ingredients: ['1 cebolla mediana en brunoise'],
        timerMinutes: 8,
      },
      { title: 'Añadir la zanahoria', detail: 'Añade la zanahoria rallada y saltea removiendo para que no se pegue.', ingredients: ['2 zanahorias ralladas'], timerMinutes: 2 },
      { title: 'Tostar ajo y especias', detail: 'Añade el ajo, el jengibre y el resto del curry, y remueve sin que se quemen.', ingredients: ['3 dientes de ajo fresco, picados', '1/2 cucharadita de jengibre molido'], timerMinutes: 1 },
      { title: 'Añadir la salsa', detail: 'Baja a fuego medio-bajo, vierte la salsa del bol y remueve.', timerMinutes: 2 },
      {
        title: 'Triturar',
        detail:
          'Aparta la sartén del fuego y tritura todo con el túrmix hasta que quede una salsa lisa. Si la sartén es antiadherente, hazlo en el vaso del túrmix para no rayarla. Si prefieres trozos, salta este paso.',
      },
      {
        title: 'Terminar el pollo',
        detail:
          'Vuelve a poner la sartén a fuego suave, echa el pollo con sus jugos y cocina removiendo hasta que esté hecho por dentro. Si espesa demasiado, añade un chorrito de leche o agua.',
        timerMinutes: 6,
      },
      { title: 'Terminar con lima', detail: 'Apaga el fuego y añade el zumo y la ralladura de la lima. Prueba y ajusta con más miel o lima.', ingredients: ['1 lima (zumo y ralladura)'] },
    ],
    notes: ['No añadas sal: la soja ya sala bastante.', 'La salsa de cacahuete espesa mucho al enfriarse; para el táper déjala algo más líquida.'],
  },
  {
    id: 'pollo-pimientos-asados',
    title: 'Pollo en salsa de pimientos asados',
    summary: 'Salsa lisa de pimientos asados y queso crema light, sin trozos.',
    servings: 4,
    mainIngredients: ['pollo', 'cebolla', 'ajo', 'pimentón', 'pimientos asados', 'queso crema'],
    ingredients: [
      '900 g de pechuga de pollo en tacos',
      '1 cucharadita de sal',
      '1/2 cucharadita de pimienta molida',
      '1 cucharada de aceite de oliva',
      '1 cebolla mediana en brunoise (vale congelada)',
      '2 dientes de ajo, picados',
      '1 cucharadita de pimentón dulce',
      '300 g de pimientos asados de bote, escurridos',
      '150 ml de agua',
      '60 g de queso crema light',
    ],
    steps: [
      { title: 'Sazonar el pollo', detail: 'Mezcla el pollo con la sal y la pimienta.', ingredients: ['900 g de pechuga de pollo en tacos'] },
      {
        title: 'Pochar la cebolla',
        detail: 'Calienta el aceite a fuego medio y echa la cebolla sin descongelar. Saltea hasta que se evapore el agua y esté blanda.',
        ingredients: ['1 cebolla mediana en brunoise', '1 cucharada de aceite de oliva'],
        timerMinutes: 8,
      },
      { title: 'Ajo y pimentón', detail: 'Añade el ajo y el pimentón y remueve 30 segundos sin que se quemen.', ingredients: ['2 dientes de ajo, picados', '1 cucharadita de pimentón dulce'] },
      { title: 'Añadir los pimientos', detail: 'Echa los pimientos escurridos y el agua, y deja hervir suave.', ingredients: ['300 g de pimientos asados de bote, escurridos', '150 ml de agua'], timerMinutes: 5 },
      { title: 'Triturar la salsa', detail: 'Fuera del fuego, pasa la salsa al vaso del túrmix, tritura hasta que quede lisa y devuélvela a la sartén.' },
      {
        title: 'Cocinar el pollo en la salsa',
        detail: 'Echa el pollo crudo en la salsa, tapa y cocina a fuego suave, removiendo de vez en cuando, hasta que esté hecho por dentro.',
        timerMinutes: 10,
      },
      {
        title: 'Añadir el queso crema',
        detail: 'Baja el fuego al mínimo, añade el queso crema y remueve hasta integrarlo, sin que hierva. Prueba y ajusta de sal.',
        ingredients: ['60 g de queso crema light'],
      },
    ],
    notes: ['Si la quieres más espesa, cocina los últimos minutos sin tapa.', 'Se congela bien. Recalienta a potencia media.'],
  },
  {
    id: 'pollo-teriyaki-brocoli',
    title: 'Pollo teriyaki con brócoli',
    summary: 'Pollo dorado con salsa brillante de soja, miel, ajo y jengibre, y brócoli al dente.',
    servings: 4,
    mainIngredients: ['pollo', 'soja', 'miel', 'ajo', 'maicena', 'brócoli'],
    ingredients: [
      '900 g de pechuga de pollo en tacos',
      '1 cucharada de aceite de oliva',
      '4 cucharadas de salsa de soja',
      '2 cucharadas de miel',
      '3 dientes de ajo, rallados',
      '1/2 cucharadita de jengibre molido',
      '1 cucharada de maicena',
      '200 ml de agua fría',
      '1 brócoli grande, en ramilletes',
    ],
    steps: [
      {
        title: 'Preparar la salsa',
        detail: 'En un vaso, mezcla la soja, la miel, el ajo, el jengibre, la maicena y el agua fría hasta que la maicena se disuelva. No sales el pollo: la soja ya sala.',
        ingredients: ['4 cucharadas de salsa de soja', '2 cucharadas de miel', '3 dientes de ajo, rallados', '1 cucharada de maicena', '200 ml de agua fría'],
      },
      {
        title: 'Brócoli al microondas',
        detail: 'Pon el brócoli en un recipiente con 2 cucharadas de agua, tapado, y cuécelo a máxima potencia. Escurre y reserva. Queda al dente a propósito.',
        ingredients: ['1 brócoli grande, en ramilletes'],
        timerMinutes: 4,
      },
      {
        title: 'Dorar el pollo',
        detail: 'Calienta el aceite a fuego fuerte y dora el pollo removiendo, por tandas si la sartén es pequeña, hasta que esté dorado y casi hecho.',
        ingredients: ['900 g de pechuga de pollo en tacos', '1 cucharada de aceite de oliva'],
        timerMinutes: 8,
      },
      {
        title: 'Añadir la salsa',
        detail: 'Baja a fuego medio. Remueve el vaso, porque la maicena se va al fondo, y vierte la salsa sobre el pollo. Remueve hasta que espese y brille.',
        timerMinutes: 3,
      },
      { title: 'Mezclar con el brócoli', detail: 'Añade el brócoli escurrido, mezcla bien y apaga el fuego.' },
    ],
    notes: ['Si espesa demasiado, añade un chorrito de agua.', 'Variante con zanahoria: 3 zanahorias medianas en rodajas finas, 5-6 min al microondas.'],
  },
  {
    id: 'bolonesa-ligera',
    title: 'Boloñesa ligera de vacuno',
    summary: 'Salsa de tomate con carne picada y verdura bien integrada, para pasta o arroz.',
    servings: 4,
    mainIngredients: ['carne picada', 'cebolla', 'zanahoria', 'ajo', 'pimentón', 'tomate triturado', 'miel'],
    ingredients: [
      '500 g de carne picada de vacuno',
      '1 cucharada de aceite de oliva',
      '1 cebolla en brunoise (vale congelada)',
      '2 zanahorias ralladas',
      '3 dientes de ajo, picados',
      '1 cucharadita de pimentón dulce',
      '800 g de tomate triturado (2 botes)',
      '100 ml de agua',
      '1 cucharadita de miel',
      '1 cucharadita de sal',
      '1/2 cucharadita de pimienta molida',
      'Opcional: 400 g de lentejas cocidas de bote, escurridas',
    ],
    steps: [
      { title: 'Pochar la cebolla', detail: 'Calienta el aceite a fuego medio y pocha la cebolla hasta que se evapore el agua y esté blanda.', ingredients: ['1 cebolla en brunoise', '1 cucharada de aceite de oliva'], timerMinutes: 8 },
      { title: 'Zanahoria y ajo', detail: 'Añade la zanahoria y el ajo y saltea removiendo.', ingredients: ['2 zanahorias ralladas', '3 dientes de ajo, picados'], timerMinutes: 3 },
      {
        title: 'Dorar la carne',
        detail: 'Sube a fuego fuerte, añade la carne y deshazla con la espátula hasta que pierda el color rosado y empiece a dorarse.',
        ingredients: ['500 g de carne picada de vacuno'],
        timerMinutes: 7,
      },
      { title: 'Pimentón', detail: 'Añade el pimentón y remueve 30 segundos sin que se queme.', ingredients: ['1 cucharadita de pimentón dulce'] },
      {
        title: 'Guisar la salsa',
        detail: 'Echa el tomate, el agua, la miel, la sal y la pimienta. Cuando hierva, baja a fuego suave y cocina semitapado, removiendo de vez en cuando.',
        ingredients: ['800 g de tomate triturado (2 botes)', '100 ml de agua', '1 cucharadita de miel'],
        timerMinutes: 25,
      },
      { title: 'Lentejas (opcional)', detail: 'Si las usas, añádelas escurridas en los últimos 10 minutos. Estiran la receta hasta 6 raciones y suben la fibra.', ingredients: ['400 g de lentejas cocidas de bote, escurridas'], timerMinutes: 10 },
      { title: 'Ajustar', detail: 'Prueba y ajusta de sal. Si queda muy espesa, añade un chorrito de agua.' },
    ],
    notes: ['Aguanta 4 días en la nevera y unos 3 meses congelada.'],
  },
]
