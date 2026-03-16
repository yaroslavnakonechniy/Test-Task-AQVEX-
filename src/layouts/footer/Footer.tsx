import styles from './footer.module.scss';
import '../../assets/styles/global.scss';
import logoQ from '../../assets/icons/logoQ.svg';
import logoPartner from '../../assets/icons/logoPartner.svg';
import mastercard from '../../assets/icons/mastercard.svg';
import visa from '../../assets/icons/visa.svg';
import applePay from '../../assets/icons/applePay.svg';
import googlePay from '../../assets/icons/googlePay.svg';

export const Footer = () => {
    return(
        <>
            <footer className={styles.footer}>
                <div className={`container ${styles.footer__wrapper}`}>
                <div className={styles.footer__left}>
                    <div className={styles.footer__logos}>
                    <img src={logoQ} alt="Q" />
                    <img src={logoPartner} alt="Partner" />
                    </div>
                    <p className={styles.footer__copyright}>
                    AQVEX © 2026 | Все права защищены
                    </p>
                </div>

                <div className={styles.footer__payments}>
                    <img src={mastercard} alt="Mastercard" />
                    <img src={visa} alt="Visa" />
                    <img src={applePay} alt="Apple Pay" />
                    <img src={googlePay} alt="Google Pay" />
                </div>
                </div>
            </footer>
        </>
    )
}