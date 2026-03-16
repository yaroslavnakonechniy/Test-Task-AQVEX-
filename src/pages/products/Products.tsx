import { useState, useMemo,useEffect, useRef } from 'react';
import { useGetProductsQuery } from '../../api/productsApi';
import styles from './products.module.scss';
import '../../assets/styles/global.scss';
import { Pagination } from '../../components/pagination/Pagination';
import { CardProduct } from '../../components/cardProduct/CardProduct';
import { useOnClickOutside } from '../../hooks/useOnClickOutside';

export const Products = ({ searchQuery }: { searchQuery: string }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;
    const { data: products = [], error, isLoading } = useGetProductsQuery();
    const [sortBy, setSortBy] = useState('popularity');
    const [showSortOptions, setShowSortOptions] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useOnClickOutside(dropdownRef, () => setShowSortOptions(false));

    const sortOptions = [
        { value: 'popularity', label: 'По популярности' },
        { value: 'priceAsc', label: 'Ціна: від низької до високої' },
        { value: 'priceDesc', label: 'Ціна: від високої до низької' },
        { value: 'name', label: 'По назві' },
        { value: 'discount', label: 'Зі знижкою' },
    ];

    const { currentProducts, totalPages, filteredCount } = useMemo(() => {

    const filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const sorted = [...filtered].sort((a, b) => {
            switch (sortBy) {
                case 'priceAsc': return a.price - b.price;
                case 'priceDesc': return b.price - a.price;
                case 'name': return a.name.localeCompare(b.name);
                case 'discount': return (b.discount_percent || 0) - (a.discount_percent || 0);
                case 'popularity':
                default: return b.rating - a.rating;
            }
        });

        const startIndex = (currentPage - 1) * itemsPerPage;
        
        return {
            currentProducts: sorted.slice(startIndex, startIndex + itemsPerPage),
            totalPages: Math.ceil(filtered.length / itemsPerPage),
            filteredCount: filtered.length
        };
    }, [products, sortBy, currentPage, searchQuery, itemsPerPage]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);

    const currentSortLabel = sortOptions.find(opt => opt.value === sortBy)?.label;

    if (isLoading) return <div>Завантаження товарів...</div>;
    if (error) return <div>Помилка при завантаженні</div>;

    return(
        <>
            <main className={`container`}>
                <div className={styles['catalog-toolbar']}>
                    <div className={styles['catalog-toolbar__total']}>
                        <span className={styles['catalog-toolbar__count']}>
                            {searchQuery ? `Найдено: ${filteredCount}` : `${products.length} товаров`}
                        </span>
                    </div>
                    
                    <div className={styles['catalog-toolbar__sorting']} ref={dropdownRef}>
                        <span 
                            className={`
                                ${styles['catalog-toolbar__sort-btn']} 
                                ${showSortOptions ? styles['catalog-toolbar__sort-btn--active'] : ''}
                            `}
                            onClick={() => setShowSortOptions(!showSortOptions)}
                        >
                            {currentSortLabel}
                        </span>

                        {showSortOptions && (
                          <div className={styles['sort-dropdown__menu']}>
                            {sortOptions.map(option => (
                              <button
                                key={option.value}
                                className={`${styles['sort-dropdown__item']} ${
                                  sortBy === option.value ? styles['sort-dropdown__item--active'] : ''
                                }`}
                                onClick={() => {
                                  setSortBy(option.value);
                                  setShowSortOptions(false);
                                }}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        )}
                    </div>
                </div>

                <div className={styles['product-grid']}>
                    {currentProducts.map(item => (
                        <CardProduct key={item.id} data={item} />
                    ))}
                </div>

                {totalPages > 1 && (
                    <Pagination 
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                )}
                
            </main>
        </>
    )
}
