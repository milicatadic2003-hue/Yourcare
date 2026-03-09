export interface Product {
    _id: string;
    name: string;
    brand: string;
    category: string;
    suitableFor: string[];
    description: string;
    detail:String;
    imageUrl: string;
    price: number;
    availableIn: string[];
    timeOfDay: 'Jutro' | 'Veče' | 'Oba';
    steps?: string;
}