import styles from './GameButton.module.css'

export default function GameButton({name, image, onClick}) {

  return (
    <button 
      type="button"
      name={name}
      id={name}
      onClick={onClick}
      className={styles.button}
    >
      <img src={image} alt={name} className={styles.iconImage} />
    </button>
  )
}