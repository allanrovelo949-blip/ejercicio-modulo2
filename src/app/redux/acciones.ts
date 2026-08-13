export interface ElementoVoto {
  id: string;
  nombre: string;
  descripcion: string;
  votos: number;
}

export type Action =
  | { type: 'AGREGAR_ELEMENTO'; payload: { nombre: string; descripcion: string } }
  | { type: 'BORRAR_ELEMENTO'; payload: string }
  | { type: 'VOTAR_POSITIVO'; payload: string }
  | { type: 'VOTAR_NEGATIVO'; payload: string };
