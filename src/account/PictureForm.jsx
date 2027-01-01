// Choose a picture, then move and zoom it until it fits the square
import { useEffect, useState } from "react";
import Cropper from "react-easy-crop";
import "react-easy-crop/react-easy-crop.css";
import Icon from "../shared/Icon";
import { ActionButton, FormError, Slider } from "../shared/controls";
import { useAuth } from "./AuthContext";
import { useSave } from "./AccountForms";

// Small, because it's kept in the account's data. The same size as the app's
const SIZE = 150;

async function cut(address, area) {
  const image = new Image();
  image.src = address;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  canvas
    .getContext("2d")
    .drawImage(image, area.x, area.y, area.width, area.height, 0, 0, SIZE, SIZE);
  return canvas.toDataURL("image/jpeg", 0.8);
}

export default function PictureForm({ done }) {
  const { changePicture, hasOwnPicture } = useAuth();
  const [address, setAddress] = useState("");
  const [unreadable, setUnreadable] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState(null);
  const { error, busy, save } = useSave();

  useEffect(() => () => URL.revokeObjectURL(address), [address]);

  const choose = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAddress(URL.createObjectURL(file));
    setUnreadable(false);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setArea(null);
  };

  return (
    <div className="hm-form hm-open">
      <label className="hm-action hm-file">
        <Icon name="photo_camera" />
        {address ? "choose a different picture" : "choose a picture"}
        <input type="file" accept="image/*" onChange={choose} />
      </label>

      {address && !unreadable && (
        <>
          <div className="hm-cropper">
            <Cropper
              image={address}
              crop={crop}
              zoom={zoom}
              aspect={1}
              showGrid={false}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={(_, pixels) => setArea(pixels)}
              mediaProps={{ onError: () => setUnreadable(true) }}
            />
          </div>
          <Slider
            label="zoom"
            unit="x"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={setZoom}
          />
          <ActionButton
            icon="check_circle"
            main
            disabled={busy || !area}
            onClick={() =>
              save(async () => {
                await changePicture(await cut(address, area));
                done("Your picture has been changed.");
              })
            }
          >
            {busy ? "Saving..." : "Use this picture"}
          </ActionButton>
        </>
      )}

      <FormError>
        {unreadable ? "Your browser can't open that picture. Try a JPEG or PNG." : error}
      </FormError>

      {hasOwnPicture && !address && (
        <ActionButton
          icon="close"
          disabled={busy}
          onClick={() =>
            save(async () => {
              await changePicture("");
              done("Your picture has been removed.");
            })
          }
        >
          {busy ? "Removing..." : "Remove your picture"}
        </ActionButton>
      )}
    </div>
  );
}
