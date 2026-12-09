import React from "react";
import GeneralInformation from "../../components/StoreSettings/GeneralInformation";
import DiscountSettings from "../../components/StoreSettings/ShippingSettings";
import HeroSlideForm from "../../components/StoreSettings/heroSlides";

function StoreSettings() {
  return (
    <>
      <GeneralInformation />
      <DiscountSettings />
      <HeroSlideForm />
    </>
  );
}

export default StoreSettings;
