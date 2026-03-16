import styles from './pagination.module.scss';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export const Pagination = ({ 
    currentPage, 
    totalPages, 
    onPageChange 
}: PaginationProps) => {
    
    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };
    
    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };
    
    const handlePageClick = (page: number) => {
        onPageChange(page);
    };
    
    // Генеруємо масив номерів сторінок для відображення
    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const maxVisible = 7; // Максимальна кількість елементів (включаючи крапки)
        
        if (totalPages <= maxVisible - 2) { // -2 для крапок
            // Якщо сторінок мало, показуємо всі
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Завжди показуємо першу сторінку
            pages.push(1);
            
            // Визначаємо, чи потрібні крапки після першої сторінки
            if (currentPage > 3) {
                pages.push('...');
            }
            
            // Показуємо поточну сторінку та сусідні
            let start = Math.max(2, currentPage - 1);
            let end = Math.min(totalPages - 1, currentPage + 1);
            
            // Якщо поточна сторінка близько до початку
            if (currentPage <= 3) {
                end = 4;
            }
            
            // Якщо поточна сторінка близько до кінця
            if (currentPage >= totalPages - 2) {
                start = totalPages - 3;
            }
            
            for (let i = start; i <= end; i++) {
                if (!pages.includes(i)) {
                    pages.push(i);
                }
            }
            
            // Визначаємо, чи потрібні крапки перед останньою сторінкою
            if (currentPage < totalPages - 2) {
                if (!pages.includes('...')) {
                    pages.push('...');
                }
            }
            
            // Завжди показуємо останню сторінку
            if (!pages.includes(totalPages)) {
                pages.push(totalPages);
            }
        }
        
        return pages;
    };

    return (
        <div className={styles.pagination}>
            <button
                className={`${styles.pagination__arrow} ${currentPage === 1 ? styles.disabled : ''}`}
                onClick={handlePrevious}
                disabled={currentPage === 1}
            >
                ←
            </button>
            
            <div className={styles.pagination__items}>
                {getPageNumbers().map((page, index) => 
                    typeof page === 'string' ? (
                        <span key={`dots-${index}`} className={styles.pagination__dots}>
                            {page}
                        </span>
                    ) : (
                        <button
                            key={page}
                            className={`${styles.pagination__item} ${currentPage === page ? styles['pagination__item--active'] : ''}`}
                            onClick={() => handlePageClick(page)}
                        >
                            {page}
                        </button>
                    )
                )}
            </div>
            
            <button
                className={`${styles.pagination__arrow} ${currentPage === totalPages ? styles.disabled : ''}`}
                onClick={handleNext}
                disabled={currentPage === totalPages}
            >
                →
            </button>
        </div>
    );
};

