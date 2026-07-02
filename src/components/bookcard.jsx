import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleItem } from '../store/favoritesslice';

export const BookCard = React.memo(({ data }) => {
  const dispatch = useDispatch();
  const retainedCollection = useSelector(state => state.favorites.items);
  const activeState = retainedCollection.some(item => item.id === data.id);

  const attributes = data.volumeInfo || {};
  const coverUrl = attributes.imageLinks?.thumbnail || 'https://via.placeholder.com/128x192?text=No+Cover';
  const name = attributes.title || 'Untitled Reference';
  const writers = attributes.authors ? attributes.authors.join(', ') : 'Unknown Author';
  const snippets = attributes.description ? `${attributes.description.substring(0, 85)}...` : 'No explicit summary fields populated.';

  return (
    <div className="bg-bg-surface rounded-2xl p-5 shadow-[0_8px_30px_rgb(121,136,190,0.04)] border border-gray-100 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1">
      <div>
        <div className="h-48 flex items-center justify-center bg-brand-light rounded-xl overflow-hidden p-4 mb-4">
          <img src={coverUrl} alt={name} className="h-full object-contain shadow-sm rounded" />
        </div>
        <h3 className="text-base font-semibold text-text-main mb-1 truncate">{name}</h3>
        <p className="text-xs text-text-muted mb-3 truncate">{writers}</p>
        <p className="text-xs text-text-main leading-relaxed mb-5">{snippets}</p>
      </div>
      <div className="grid grid-cols-2 gap-3 mt-auto">
        <Link to={`/book/${data.id}`} className="bg-brand-light text-brand text-xs font-medium py-2.5 px-4 rounded-xl text-center hover:bg-gray-200/70 transition-colors">
          View Profile
        </Link>
        <button 
          onClick={() => dispatch(toggleItem(data))}
          className={`text-xs font-medium py-2.5 px-4 rounded-xl text-white transition-colors cursor-pointer ${activeState ? 'bg-danger-main hover:opacity-90' : 'bg-brand hover:opacity-90'}`}
        >
          {activeState ? 'Discard' : 'Save'}
        </button>
      </div>
    </div>
  );
});

BookCard.displayName = 'BookCard';