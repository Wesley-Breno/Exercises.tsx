import styles from './Heading.module.css'

interface HeadingProps {
    children: React.ReactNode;
    attr1: number;
}

export function Heading({ children, attr1 }: HeadingProps) {
    return <h1 className={styles.cyan}>{children}{attr1}</h1>
}
