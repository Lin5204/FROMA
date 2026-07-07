import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AdminApp } from "@/components/admin/admin-app";

describe("admin app", () => {
  it("logs in with demo credentials and shows Chinese management tabs", () => {
    render(<AdminApp />);

    fireEvent.change(screen.getByLabelText("用户名"), { target: { value: "admin" } });
    fireEvent.change(screen.getByLabelText("密码"), { target: { value: "123456" } });
    fireEvent.click(screen.getByRole("button", { name: "登录后台" }));

    expect(screen.getByRole("heading", { name: "仪表盘" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "商品管理" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Hero 管理" })).toBeInTheDocument();
  });

  it("shows a validation message for wrong credentials", () => {
    render(<AdminApp />);

    fireEvent.change(screen.getByLabelText("用户名"), { target: { value: "admin" } });
    fireEvent.change(screen.getByLabelText("密码"), { target: { value: "wrong" } });
    fireEvent.click(screen.getByRole("button", { name: "登录后台" }));

    expect(screen.getByText("账号或密码错误")).toBeInTheDocument();
  });
});
