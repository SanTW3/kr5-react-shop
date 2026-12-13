const url=`${import.meta.env.BASE_URL}products.json`;
async function load(){const r=await fetch(url);if(!r.ok)throw new Error('Не удалось загрузить каталог.');const data=await r.json();if(!Array.isArray(data))throw new Error('Неверный формат каталога.');return data}
export const getProducts=load;
export async function getProductById(id){return (await load()).find(p=>p.id===id)||null}
