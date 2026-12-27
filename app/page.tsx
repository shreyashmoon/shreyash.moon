"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DesignerProfile from "@/components/DesignerProfile";
import DeveloperProfile from "@/components/DeveloperProfile";
import ProfileToggle, { type ProfileKind } from "@/components/ProfileToggle";
import TransitionOverlay from "@/components/TransitionOverlay";

export default function Home() {
  const [profile, setProfile] = useState<ProfileKind>("developer");
  const [transitionTarget, setTransitionTarget] = useState<ProfileKind | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const switchProfile = useCallback(
    (next: ProfileKind) => {
      if (next === profile || transitionTarget) return;
      // Drop any section hash (e.g. #skills) so the other profile
      // never inherits the previous profile's address.
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
      setTransitionTarget(next);
      // Swap underneath the bars at the midpoint of the 2.5s sweep.
      timers.current.push(
        window.setTimeout(() => {
          setProfile(next);
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        }, 1250)
      );
      timers.current.push(
        window.setTimeout(() => setTransitionTarget(null), 2600)
      );
    },
    [profile, transitionTarget]
  );

  const toggle = (
    <ProfileToggle
      profile={transitionTarget ?? profile}
      onSwitch={switchProfile}
      disabled={transitionTarget !== null}
    />
  );

  return (
    <>
      {profile === "developer" ? (
        <DeveloperProfile toggle={toggle} />
      ) : (
        <DesignerProfile toggle={toggle} />
      )}
      {transitionTarget && <TransitionOverlay target={transitionTarget} />}
    </>
  );
}
