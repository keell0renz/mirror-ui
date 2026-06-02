"use client";

import BlockAuthCard01 from "./auth-card-01";

export default function BlockAuthCardCarded01() {
  return (
    <div className="bg-muted [&>*]:!shadow-regular-md flex w-full items-center justify-center rounded-3xl p-8 sm:p-12">
      <BlockAuthCard01 />
    </div>
  );
}
