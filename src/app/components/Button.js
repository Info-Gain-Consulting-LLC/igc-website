import Spinner from './Spinner'

export default function Button({
  className,
  Component,
  componentClassName,
  disabled,
  name,
  onClick,
  type = "PRIMARY",
  loading = false,
}) {
  let _className = "";

  switch (type) {
    case "PRIMARY":
      _className = `bg-primary rounded-full py-2 text-light text-sm md:text-lg text-center cursor-pointer transition-all ease-in-out border border-primary/80 active:shadow-lg outline-none focus:ring-2 ring-primary/80 ring-offset-2 ${className} flex gap-2 items-center justify-center ${
        disabled ? " cursor-not-allowed opacity-50" : " hover:bg-light hover:text-primary"
      } ${Component ? " flex  items-center " : ""}`;
      break;

    case "SECONDARY":
      _className = `bg-white rounded-full py-2 text-sm md:text-lg text-center cursor-pointer border font-semibold hover:text-light transition-all ease-in-out outline-none ${className} flex gap-2 items-center justify-center ${
        disabled
          ? " cursor-not-allowed opacity-50"
          : " hover:shadow hover:text-light"
      }  ${Component ? " flex  items-center " : ""}`;
      break;

    default:
      break;
  }

  return (
    <button className={_className} disabled={disabled} onClick={onClick}>
      {loading && <Spinner className={'h-5 w-5'}/>}
      {name}
      {Component && <Component className={componentClassName}/>}
    </button>
  );
}
