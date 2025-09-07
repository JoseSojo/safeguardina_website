export interface ChartData {
  name: string;
  [key: string]: number | string; // Permite cualquier otra propiedad (pv, uv, amt, etc.) con valores numéricos o de texto.
}

export interface ChartProps {
  data: ChartData[]; // Un array de objetos que siguen la interfaz ChartData.
  dataKeys: string[]; // Un array de las claves de los datos que se van a graficar (por ejemplo, ['pv', 'uv']).
  title: string; // Título opcional del gráfico.
}

