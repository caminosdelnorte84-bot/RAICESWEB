import { createClient } from '@supabase/supabase-js';
import { indumentaria } from './src/lib/data';
import * as dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function migrate() {
  console.log('Iniciando migración de productos de Indumentaria Corporativa...');

  const productsToInsert = indumentaria.map(p => ({
    name: p.name,
    price: p.price,
    old_price: p.oldPrice || null,
    discount: p.discount || null,
    rating: p.rating || null,
    reviews: p.reviews || null,
    image: p.image,
    low_stock: p.lowStock || null,
    category: p.category
  }));

  const { data, error } = await supabase
    .from('products')
    .insert(productsToInsert);

  if (error) {
    console.error('Error durante la migración:', error);
  } else {
    console.log('Migración de Indumentaria completada exitosamente.');
  }
}

migrate();
