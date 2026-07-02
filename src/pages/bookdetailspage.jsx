import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { executeItemLookup } from '../services/api';

const BookDetailsPage = () => {
  const { id } = useParams();
  const [dataset, setDataset] = useState(null);
  const [lifecycle, setLifecycle] = useState('loading');

  useEffect(() => {
    let componentsMounted = true;
    const executeRetrieval = async () => {
      try {
        const itemInfo = await executeItemLookup(id);
        if (componentsMounted) {
          setDataset(itemInfo);
          setLifecycle('success');
        }
      } catch {
        if (componentsMounted) setLifecycle('error');
      }
    };
    executeRetrieval();
    return () => { componentsMounted = false; };
  }, [id]);

  if (lifecycle === 'loading') return <div className="text-center text-sm text-text-muted py-24">Loading ...</div>;
  if (lifecycle === 'error') return <div className="text-center text-sm text-danger-main py-24">Something went wrong.</div>;

  const coreMeta = dataset.volumeInfo || {};

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <Link to="/" className="inline-block bg-brand-light text-brand text-xs font-medium py-2 px-4 rounded-xl mb-6 hover:bg-gray-200/60 transition-colors">
        ← Return to Main Terminal
      </Link>
      <div className="bg-bg-surface border border-gray-100 rounded-3xl p-6 md:p-8 shadow-[0_10px_40px_rgb(121,136,190,0.03)] flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3 flex justify-auto items-start">
          <img src={coreMeta.imageLinks?.thumbnail || 'https://via.placeholder.com/200x300?text=No+Cover'} alt={coreMeta.title} className="w-full max-w-[220px] rounded-2xl shadow-md mx-auto md:mx-0 object-cover" />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-text-main mb-2">{coreMeta.title}</h1>
          <h2 className="text-sm md:text-base text-text-muted font-normal mb-6">{coreMeta.authors?.join(', ')}</h2>
          
          <div className="grid grid-cols-3 gap-4 border-b border-gray-100 pb-5 mb-5 text-xs text-text-main">
            <div><span className="block text-[10px] text-text-muted font-medium mb-0.5">Publisher</span><strong>{coreMeta.publisher || 'N/A'}</strong></div>
            <div><span className="block text-[10px] text-text-muted font-medium mb-0.5">Date</span><strong>{coreMeta.publishedDate || 'N/A'}</strong></div>
            <div><span className="block text-[10px] text-text-muted font-medium mb-0.5">Pages</span><strong>{coreMeta.pageCount || 'N/A'}</strong></div>
          </div>

          <div className="text-xs md:text-sm text-text-main leading-relaxed space-y-3" dangerouslySetInnerHTML={{ __html: coreMeta.description || 'No descriptive textual profile compiled.' }} />
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;