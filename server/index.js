import express from "express";
import cors from "cors";

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

const baseItems = [
  {
    id: 1,
    title: "Control Panel",
    summary: "Live metrics and project status.",
    details: "Fresh conversion and active user metrics.",
    tag: "analytics",
    priority: "A",
    updated: "just now"
  },
  {
    id: 2,
    title: "Marketing",
    summary: "Active campaigns and channels.",
    details: "A new targeting segment was added.",
    tag: "marketing",
    priority: "B",
    updated: "5 minutes ago"
  },
  {
    id: 3,
    title: "Catalog",
    summary: "New products and collections.",
    details: "Prices were updated for hot items.",
    tag: "catalog",
    priority: "A",
    updated: "10 minutes ago"
  },
  {
    id: 4,
    title: "Partners",
    summary: "Recent deals and integrations.",
    details: "A new logistics provider was connected.",
    tag: "partners",
    priority: "C",
    updated: "20 minutes ago"
  },
  {
    id: 5,
    title: "Support",
    summary: "Ticket pulse and SLA.",
    details: "Average response time dropped by 12%.",
    tag: "support",
    priority: "B",
    updated: "30 minutes ago"
  },
  {
    id: 6,
    title: "Logistics",
    summary: "Tracking and routes.",
    details: "New delivery routes were added.",
    tag: "logistics",
    priority: "A",
    updated: "1 hour ago"
  }
];

const getRandomUpdate = () => {
  const updates = [
    "Added 3 new products.",
    "Push channel activated.",
    "A fresh brief was received.",
    "A new sales report was generated.",
    "Login security was strengthened.",
    "A new promo campaign went live."
  ];
  const priorities = ["A", "B", "C"];
  const now = new Date();
  return {
    details: updates[Math.floor(Math.random() * updates.length)],
    updated: now.toLocaleTimeString("en-US"),
    priority: priorities[Math.floor(Math.random() * priorities.length)]
  };
};

let items = [...baseItems];

app.get("/api/items", (req, res) => {
  res.json({
    items
  });
});

app.post("/api/items/:id/refresh", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) {
    res.status(404).json({ message: "Item not found" });
    return;
  }
  const update = getRandomUpdate();
  items[index] = {
    ...items[index],
    ...update
  };
  res.json({ item: items[index] });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
