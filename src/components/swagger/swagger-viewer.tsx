"use client";

import SwaggerUI from "swagger-ui-react";

export function SwaggerViewer() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/60 bg-white/85 shadow-[0_26px_60px_-34px_rgba(10,23,36,0.4)]">
      <SwaggerUI
        url="/api/openapi"
        docExpansion="list"
        defaultModelExpandDepth={2}
        displayRequestDuration
      />
    </div>
  );
}
