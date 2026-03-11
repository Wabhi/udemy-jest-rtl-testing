import classNames from "classnames";
import Label from "./Label";

function CheckBox({ className, Label, ...rest }) {
  const classes = classNames(
    "h-5 w-5 rounded-md border-gray-200 bg-white shadow-sm",
    className,
  );
  return (
    <div className="flex gap-4">
      <input type="checkbox" id={rest.name} {...rest} className={classes} />
      <Label htmlFor={rest.name}>{Label}</Label>
    </div>
  );
}

export default CheckBox;
