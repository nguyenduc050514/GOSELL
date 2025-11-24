// src/hooks/useAppDispatch.ts
"use client";
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import type { RootState } from "../store/reducers";
import type { AppDispatch } from "../store";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
