import styles from "./ButtonsContainer.module.css";
const ButtonsContainer = ({ onButtonlick }) => {
  const ButtonNames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  return (
    <div className={styles.buttonsContainer}>
      {ButtonNames.map((item) => (
        <button className={styles.button} onClick={() => onButtonlick(item)}>
          {item}
        </button>
      ))}
    </div>
  );
};
export default ButtonsContainer;
