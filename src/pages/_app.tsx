import { useRouter } from "next/router";
import { useEffect } from "react";

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    if (router.pathname !== "/") {
      router.push("/"); // only redirect if not already on /
    }
  }, [router.pathname]);

  return <Component {...pageProps} />;
}

export default MyApp;
