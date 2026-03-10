import { useContext } from "react";
import { TaskContext } from "../contexts/TaskContext";
import styles from "./styles.module.css";

export function CountDown() {
  const taskContext = useContext(TaskContext);
  
  return <div className={styles.container}>00:00</div>;
}
