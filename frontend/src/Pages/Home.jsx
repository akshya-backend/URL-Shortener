import { useState, useEffect } from "react";
import ShortenForm from "../components/Analytics";
import LinkList from "../components/Signup";
import { fetchLinks } from "../services/api";

export default function Home() {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    fetchLinks().then(setLinks);
  }, []);

  return (
    <div>
      <ShortenForm onShortened={(l) => setLinks([l, ...links])} />
      <LinkList links={links} />
    </div>
  );
}
