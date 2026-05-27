'use client'


import styles from './Product.module.css'

interface ProductCard{
    image: string
    title: string
    rating: number
    stock: number
    price: number
}



const Product = ({ image, title, rating, stock, price }: ProductCard) => {

    

    return (
        <div className={styles.container}>
            <div className={styles.inner}>
                <div>
                    <img className={styles.productImage} src={image} alt={title} width={270} height={265} />
                </div>
                <div className={styles.lowerWrapper}>
                    <div className={styles.titleWrapper}>
                        {title}
                    </div>
                    <div className={styles.bottomWrapper}>
                        <span>{rating}</span>
                        <span>{`(${stock})`}</span>
                        <span className={styles.priceWrapper}>{price}$</span>
                    </div>
                </div>
            </div>
        
        </div>
    )
}

export default Product;