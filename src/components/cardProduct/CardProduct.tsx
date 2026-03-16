import styles from './cardProduct.module.scss';
import type { IProduct } from '../../interface/product';

interface CardProductProps {
  data: IProduct;
}

const IMAGE_BASE_URL = 'https://ip-194-99-21-145-139178.vps.hosted-by-mvps.net';

export const CardProduct = ({ data }: CardProductProps) => {
    console.log("Image source:", data.image);
    return(
        <>
            <article className={styles['product-card']}>
                <div className={styles['product-card__image-wrapper']}>
                    <img src={`${IMAGE_BASE_URL}/${data.image}`} alt="Товар" className={styles['product-card__image']} />
                </div>
                
                <div className={styles['product-card__content']}>
                <div className={styles['product-card__price-block']}>
                    <span className={styles['product-card__price-old']}>{data.old_price}</span>
                    <span className={styles['product-card__price-current']}>{data.price} {data.currency}</span>
                    <span className={styles['product-card__badge']}>{data.discount_percent}%</span>
                </div>
                
                <h3 className={styles['product-card__title']}>
                    {data.name}
                </h3>
                
                <div className={styles['product-card__rating']}>
            
                    {[...Array(5)].map((_, index) => (
                        <span 
                            key={index} 
                            className={`${styles['product-card__stars']} ${index < data.rating ? styles['star--filled'] : ''}`}
                        >
                            ★
                        </span>
                    ))}
                
                    <span className={styles['product-card__reviews']}>{data.reviews_count}</span>
                </div>
                
                <div className={styles['product-card__info']}>
                    <span className={`
                        ${styles['product-card__status']} 
                        ${data.in_stock ? styles['product-card__status--available'] : styles['product-card__status--unavailable']}
                    `}>
                        {data.in_stock ? 'В наличии' : 'Нет в наличии'}
                    </span>
                    
                    <span className={styles['product-card__category']}>
                        {data.category}
                    </span>
                </div>

                <div className={styles['product-card__footer']}>
                    <div className={styles['product-card__volume-selects']}>
                        <span className={styles['product-card__volume-select']}>{data.selected_volume_id}</span>
                    </div>
                    <button 
                        disabled={!data.in_stock}
                        className={styles['product-card__buy-btn']} 
                    >
                        <span className={styles['product-card__buy-btn-text']}>{data.in_stock ? 'В корзину' : 'Нет в наличии'}</span>
                    </button>
                </div>
                </div>
            </article>

        </>
    )
}