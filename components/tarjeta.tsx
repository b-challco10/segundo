import "@/components/tarjeta.css";
import Encabezado from "@/components/encabezado";
import Item from "@/components/item";
const Tarjeta = () => {
  return (
    <div className="tarjeta-t">
        <Encabezado />
        <Item />
        <Item />
        <Item />
        <Item />
    </div>
  );
}
export default Tarjeta;