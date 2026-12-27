'use client';

import Listings from '../../listings/page';
export default function CategoryPage({ params }) { return <Listings fixedCategory={params.id} />; }
