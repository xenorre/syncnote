import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import { RouterProvider } from "react-router";
import { router } from "@/app/router";
import GlobalProviders from "@/providers/GlobalProviders";
import "./index.css";

const rootElement = document.getElementById("root");

createRoot(rootElement!).render(
	<StrictMode>
		<ErrorBoundary fallback={<div>Something went wrong.</div>}>
			<GlobalProviders>
				<RouterProvider router={router} />
			</GlobalProviders>
		</ErrorBoundary>
	</StrictMode>,
);
