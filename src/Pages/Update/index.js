import { useParams } from "react-router-dom";
import { Missing } from "../../App";
import { GuestForm } from "../Create";

export function Update({list, ...props}) {
  const {id} = useParams();
  const guest = list.find(g => g.id === id);
  if (!guest) return <Missing />;
  return <GuestForm key={id} guest={guest} list={list} {...props} />;
}