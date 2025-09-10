'use client';

import { Form, Input, Button, Card, CardHeader, CardFooter } from '@heroui/react';
import { useRegister } from './Context/RegisterContext';

export default function RegisterForm() {
  const { userForm, setUserForm, register } = useRegister();

  return (
    <div>
      <Card>
        <CardHeader className="text-2xl font-bold text-center mb-4">Đăng ký</CardHeader>
        <Form
          onSubmit={(e) => {
            e.preventDefault();
            register();
          }}
          className="flex flex-col gap-4"
        >
          <Input
            name="username"
            placeholder="Tên đăng nhập"
            value={userForm.username}
            onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
            isRequired
            errorMessage="Tên không được để trống"
            className="border-0 focus:ring-0 shadow-sm rounded-md transition"
             style={{ height: "40px", marginBottom: "10px", border: "0px", width: "90%" }}
          />
          <Input
            name="email"
            type="email"
            placeholder="Email"
            value={userForm.email}
            onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
            isRequired
            errorMessage="Email không hợp lệ"
            className="border-0 focus:ring-0 shadow-sm rounded-md transition"
             style={{ height: "40px", marginBottom: "10px", border: "0px", width: "90%" }}
          />
          <Input
            name="password"
            type="password"
             style={{ height: "40px", marginBottom: "10px", border: "0px", width: "90%" }}
            placeholder="Mật khẩu"
            value={userForm.password}
            onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
            isRequired
            errorMessage="Mật khẩu không được để trống"
            className="border-0 focus:ring-0 shadow-sm rounded-md transition"
          />
          <input
            
            type="file"
            accept="image/*"
            onChange={(e) => setUserForm({ ...userForm, avatar: e.target.files?.[0] || null })}
            className="mt-2"
          />
          <CardFooter className="flex justify-end mt-4">
            <Button 
                type="submit"
                style={{backgroundColor:"blueviolet" ,border: 20, borderRadius: "10px", color: "white" }}
                 >
              Đăng ký
            </Button>
          </CardFooter>
        </Form>
      </Card>
    </div>
  );
}
