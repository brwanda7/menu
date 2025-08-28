import dynamic from 'next/dynamic';


const EpubReader = dynamic(() => import('@/components/menu'), { ssr: false });

export default function HomePage() {
  return (
    <div>
      <EpubReader />
    </div>
  );

  
}



