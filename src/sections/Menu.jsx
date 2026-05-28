import { useNavigate } from "react-router-dom";
import MenuCategories from "../components/MenuCategories";

export default function Menu() {
  const navigate = useNavigate();

  return (
    <section id="menu" style={{ minHeight: "100vh" }}>
      <MenuCategories onSelect={(cat) => navigate(`/menu/${cat.name.toLowerCase()}`)} />
    </section>
  );
}