import { Container } from "../../components/Container";
import MainTemplate from "../../templates/MainTemplate";

export function NotFound() {
  return (
    <MainTemplate>
      <Container>
        <p>Ops... Página não encontrada!</p>
      </Container>
    </MainTemplate>
  );
}

export default NotFound;