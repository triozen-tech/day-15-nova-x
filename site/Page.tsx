// Nova X · the page (site/DESIGN.md: Swiss launch poster, 12 sections incl. loader + nav).
import TitleFilm from "./components/TitleFilm";
import Elevation from "./components/Elevation";
import LightRuns from "./components/LightRuns";
import PadLoupe from "./components/PadLoupe";
import Numbers from "./components/Numbers";
import DayOne from "./components/DayOne";
import Editions from "./components/Editions";
import Players from "./components/Players";
import Countdown from "./components/Countdown";
import Ticket from "./components/Ticket";
import LaunchDock, { CornerMark } from "./components/LaunchDock";
import { PowerFlash, ToneWatcher } from "./components/kit";
import LaunchLoader from "./components/LaunchLoader";
import Traveller from "./components/Traveller";

export default function Page() {
  return (
    <main data-travel-page className="relative">
      <LaunchLoader />
      <ToneWatcher />
      <CornerMark />
      <TitleFilm />
      <Elevation />
      <LightRuns />
      {/* X1: Performance slides up over the pinned Pad section (bottom-aligned sticky, lesson 87) */}
      <div className="relative" data-overlap-pad>
        <PadLoupe />
        <Numbers />
      </div>
      <DayOne />
      <Editions />
      <Players />
      {/* X40: the footer is revealed under the page (bottom-sticky inside this wrapper) */}
      <div className="relative" data-reveal-footer>
        <Countdown />
        <Ticket />
      </div>
      {/* record: the very end of the page (lesson 66: never a stop on the sticky footer itself) */}
      <div className="h-px" data-record-time="1.4" data-record-hold="0.9" data-record-align="bottom" data-record-label="Footer" />
      <PowerFlash />
      <Traveller />
      <LaunchDock />
    </main>
  );
}
