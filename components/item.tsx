import "@/components/item.css";
import Detalle from "@/components/detalle";
const Item = () => {
  return (
    <div className="item-t">
        <div className="imagen"></div>
        <div className="lado-der">
            <Detalle />
            <div className="icono"></div>
        </div>
    </div>
  );
}
export default Item;