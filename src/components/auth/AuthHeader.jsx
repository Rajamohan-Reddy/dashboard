import Logo from "../ui/Logo";

function AuthHeader({
  title,
  subtitle,
}) {

  return (
    <div className="mb-8">

      <div className="mb-8 flex justify-center">
        <Logo />
      </div>

      <div className="text-center">

        <h2 className="mb-2 text-3xl font-bold">
          {title}
        </h2>

        <p className="text-zinc-400">
          {subtitle}
        </p>

      </div>

    </div>
  );
}

export default AuthHeader;