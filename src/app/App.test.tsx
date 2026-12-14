import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { projects } from "@/data/projects";
import { AppRoutes } from "./App";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe("routing", () => {
  it("renders the home page with the hero heading", async () => {
    renderAt("/");
    expect(
      await screen.findByRole("heading", { level: 1, name: /Vaibhav More/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
  });

  it("filters projects by kind", async () => {
    const user = userEvent.setup();
    renderAt("/projects");

    await screen.findByRole("heading", { level: 1, name: /shipped/i });
    const clientCount = projects.filter((project) => project.kind === "client").length;
    const personalCount = projects.length - clientCount;

    expect(screen.getAllByRole("tab")).toHaveLength(projects.length);

    const filters = within(screen.getByRole("group", { name: "Project type" }));
    await user.click(filters.getByRole("button", { name: /Personal/ }));
    expect(screen.getAllByRole("tab")).toHaveLength(personalCount);
    expect(filters.getByRole("button", { name: /Personal/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.click(filters.getByRole("button", { name: /Client work/ }));
    expect(screen.getAllByRole("tab")).toHaveLength(clientCount);
  });

  it("puts the best four projects up front on mobile, with the rest behind 'Show more'", async () => {
    const user = userEvent.setup();
    renderAt("/projects");

    await screen.findByRole("heading", { level: 1, name: /shipped/i });
    const topPicks = screen.getByText("Top picks").parentElement!;
    const cards = within(topPicks).getAllByRole("button");
    expect(cards).toHaveLength(4);
    expect(cards[0]).toHaveTextContent(projects[0]!.name);

    await user.click(
      screen.getByRole("button", { name: `Show ${projects.length - 4} more projects` }),
    );
    expect(screen.getByRole("button", { name: "Show fewer" })).toBeInTheDocument();

    await user.click(cards[1]!);
    const sheet = await screen.findByRole("dialog", { name: /details/ });
    expect(within(sheet).getByRole("heading", { level: 3 })).toHaveTextContent(
      projects[1]!.name,
    );
  });

  it("shows project details for the selected tab", async () => {
    const user = userEvent.setup();
    renderAt("/projects");

    const panel = await screen.findByRole("tabpanel");
    expect(within(panel).getByRole("heading", { level: 3 })).toHaveTextContent(
      projects[0]!.name,
    );

    await user.click(screen.getByRole("tab", { name: new RegExp(projects[1]!.name) }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent(projects[1]!.description);
  });

  it("switches experience tabs", async () => {
    const user = userEvent.setup();
    renderAt("/experience");

    const main = await screen.findByRole("main");
    expect(await within(main).findByText("Kerv Digital")).toBeInTheDocument();

    await user.click(within(main).getByRole("button", { name: /Internships/ }));
    expect(within(main).getByText("Fukoku India Pvt Ltd.")).toBeInTheDocument();
    expect(within(main).queryByText("Kerv Digital")).not.toBeInTheDocument();
  });

  it("shows a 404 page for unknown routes", async () => {
    renderAt("/does-not-exist");
    expect(await screen.findByText("404")).toBeInTheDocument();
  });
});
