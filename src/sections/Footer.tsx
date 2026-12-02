import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-3 pb-32 pt-8 text-[13px] text-faint sm:flex-row sm:items-start sm:justify-between">
        <p>© 2026 {profile.firstName} {profile.lastName} · Hyderabad, India</p>
        <p className="max-w-md sm:text-right">
          3D model: “Classic Laptop” by Arrangemonk (CC0,{" "}
          <a href="https://polyhaven.com/a/classic_laptop" target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-muted hover:underline">
            Poly Haven
          </a>
          ) · Project mockups are AI-generated
        </p>
      </div>
    </footer>
  );
}
