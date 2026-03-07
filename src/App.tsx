import "./styles/theme.css";
import "./styles/global.css";

import { Container } from "./components/Container";
import { Heading } from "./components/Heading";
import { Logo } from "./components/Logo";

function App() {
  return (
    <>
      <Container>
        <Logo></Logo>
      </Container>

      <Container>
        <Heading>Chronos</Heading>
      </Container>

      <Container>MENU</Container>
      <Container>FORM</Container>
      <Container>FOOTER</Container>
    </>
  );
}

export default App;
