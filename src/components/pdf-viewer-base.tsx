import {
  // RPDefaultLayout,
  RPHorizontalBar,
  RPLayout,
  RPPages,
  RPProvider,
} from "@pdf-viewer/react";
import type { ReactNode } from "react";

interface PdfViewerBaseProps {
  children?: ReactNode;
  src?: string;
}

export default function PdfViewerBase({
  children,
  src = "https://cdn.codewithmosh.com/image/upload/v1721763853/guides/web-roadmap.pdf",
}: PdfViewerBaseProps) {
  return (
    <RPProvider src={src}>
      {children}
      {/* <RPDefaultLayout> */}
      <RPLayout
        toolbar={{
          topbar: { component: <RPHorizontalBar /> },
          // leftSidebar: { component: children },
        }}
      >
        <RPPages />
      </RPLayout>
      {/* </RPDefaultLayout> */}
    </RPProvider>
  );
}
