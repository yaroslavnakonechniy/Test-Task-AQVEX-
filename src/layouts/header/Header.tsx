import logo from '../../assets/icons/icon.svg';
import styles from './header.module.scss';
import '../../assets/styles/global.scss';

interface HeaderProps {
    searchQuery: string;
    setSearchQuery: (val: string) => void;
}

export const Header = ({ searchQuery, setSearchQuery }: HeaderProps) => {
    return(
        <>
            <header className={styles.header}>
                <div className={`container ${styles.header__wrapper}`}>
                    <div className={styles.header__logo}>
                        <a href="/" className={styles.logo} aria-label="AQVEX Home">
                            <img src={logo} alt="AQVEX" />
                        </a>
                    </div>

                    <form className={styles['search-form']} role="search">
                        <div className={styles['search-form__field']}>
                            <svg 
                                className={styles['search-form__icon']} 
                                aria-hidden="true" 
                                width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                            <input 
                                type="search"
                                className={styles['search-form__input']} 
                                placeholder="Поиск" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </form>
                </div>
            </header>
        </>
    )
}
