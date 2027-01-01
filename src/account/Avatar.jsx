// Someone's picture, or a plain icon if they don't have one
import { useState } from "react";
import Icon from "../shared/Icon";
import { useAuth } from "./AuthContext";

export default function Avatar() {
  const { picture } = useAuth();
  const [broken, setBroken] = useState("");

  return picture && picture !== broken ? (
    <img
      className="hm-avatar"
      src={picture}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setBroken(picture)}
    />
  ) : (
    <Icon name="account_circle" />
  );
}
