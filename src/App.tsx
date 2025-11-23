import { RPConfig } from "@pdf-viewer/react";
import PdfViewerBase from "./components/pdf-viewer-base";
// import SearchDemo from "./pdf/search/search-demo";
// import HighlightKeywordsDemo from "./pdf/highlight/highlight-keywords-demo";
// import HighlightSidebar from "./pdf/highlight/highlight-sidebar";
// import ElementOverlayTools from "./pdf/element-page/overlay-tools";
import BboxHighlightLayer from "./pdf/element-page/bbox-highlight-layer";

function App() {
  return (
    <div className="h-screen w-screen">
      <RPConfig licenseKey={"YOUR_LICENSE_KEY"}>
        <PdfViewerBase src="https://raw.githubusercontent.com/mozilla/pdf.js/ba2edeae/web/compressed.tracemonkey-pldi-09.pdf">
          {/* <div className="w-full border-b p-4 bg-white"> */}
          {/* <SearchDemo /> */}
          {/* <HighlightKeywordsDemo /> */}
          {/* </div> */}
          {/* <HighlightSidebar /> */}
          {/* <ElementOverlayTools /> */}
          <BboxHighlightLayer />
        </PdfViewerBase>
      </RPConfig>
    </div>
  );
}

export default App;
