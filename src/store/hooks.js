import { useDispatch, useSelector } from "react-redux";

/** Типизированные хуки в одном месте — приятная мелочь, которая экономит импорты. */
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
