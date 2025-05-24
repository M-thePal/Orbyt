import React from "react";

const QRCodeComponent = (props:any) => {
  const { record } = props;
  const qrCodeImage = record?.params?.qrCodeImage;

  return qrCodeImage ? (
    <img src={qrCodeImage} alt="QR Code" width="100" height="100" />
  ) : (
    <p>No QR Code</p>
  );
};

export default QRCodeComponent;
