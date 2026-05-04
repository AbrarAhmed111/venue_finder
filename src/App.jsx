import React, { useEffect } from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import VenueFinder from "./views/VenueFinder";

function App() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const origin = "https://deluxecatering.com";

    const sendHeight = () => {
      const { body, documentElement: html } = document;
      const height = Math.max(
        body.scrollHeight,
        body.offsetHeight,
        html.clientHeight,
        html.scrollHeight,
        html.offsetHeight
      );
      // Post height to the WordPress parent; adjust origin if domain changes.
      window.parent?.postMessage({ type: "VENUE_FINDER_HEIGHT", height }, origin);
    };

    sendHeight();
    const resizeObserver = new ResizeObserver(sendHeight);
    resizeObserver.observe(document.body);
    window.addEventListener("resize", sendHeight);
    window.addEventListener("load", sendHeight);

    // Fallback periodic sync in case images/fonts load after mount.
    const intervalId = window.setInterval(sendHeight, 1500);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", sendHeight);
      window.removeEventListener("load", sendHeight);
      window.clearInterval(intervalId);
    };
  }, []);

    return (
                <BrowserRouter>
                    <Switch>
        <Route path="*" component={VenueFinder} />
                    </Switch>
                </BrowserRouter>
    );
}

export default App;
