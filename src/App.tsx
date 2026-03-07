import "./styles/theme.css";
import "./styles/global.css";
import { Container } from "./components/Container";
import { Heading } from "./components/Heading";

function App() {
  return (
    <>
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
