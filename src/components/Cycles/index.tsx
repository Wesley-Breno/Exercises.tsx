import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";
import styles from "./styles.module.css";

export function Cycles() {
  const { state } = useTaskContext();

  const cycleStep = Array.from({ length: state.currentCycle });

  const cycleDescriptionMap = {
    workTime: "Indicador de ciclo de foco",
    shortBreakTime: "Indicador de ciclo de descanso curto",
    longBreakTime: "Indicador de ciclo de descanso longo",
  };

  return (
    <div className={styles.cycles}>
      <span>Ciclos</span>

      <div className={styles.cyclesDots}>
        {cycleStep.map((_, index) => {
          const nextCycle = getNextCycle(index);
          const nextCycleType = getNextCycleType(nextCycle);
          return (
            <span
              key={nextCycleType}
              className={`${styles.cycleDot} ${styles[nextCycleType]}`}
              aria-label={cycleDescriptionMap[nextCycleType]}
              title={cycleDescriptionMap[nextCycleType]}
            ></span>
          );
        })}
      </div>
    </div>
  );
}
