"use client";

import React from "react";
import Link from "next/link";
import { Users, FileText, CheckCircle } from "lucide-react";

export default function NavSlide() {
  return (
    <aside style={{ width: '256px', height: '100vh', backgroundColor: '#1f2937', color: '#ffffff', display: 'flex', flexDirection: 'column', boxShadow: '2px 0 5px rgba(0,0,0,0.2)',marginLeft:"-8px" }}>
      {/* Header */}
      <div style={{ padding: '1.5rem', borderBottom: '1px solid #374151' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', textAlign: 'center', letterSpacing: '0.02em' }}>Admin Panel</h2>
      </div>

      <div style={{ display: 'block', flex: 1, padding: '1rem' }}>
        {/* Quản lí user */}
        <div style={{ marginBottom: '0.5rem' }}>
          <Link
            href="/admin/user-manager"
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '0.5rem', color: '#d1d5db', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '500', transition: 'background-color 0.2s ease' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#374151'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <Users size={20} style={{ color: '#9ca3af' }} />
            <span>Quản lý user</span>
          </Link>
        </div>

        {/* Quản lí bài đăng */}
        <div style={{ marginBottom: '0.5rem' }}>
          <Link
            href="/admin/posts"
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '0.5rem', color: '#d1d5db', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '500', transition: 'background-color 0.2s ease' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#374151'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <FileText size={20} style={{ color: '#9ca3af' }} />
            <span>Quản lý bài đăng</span>
          </Link>
        </div>

        {/* Xét duyệt user */}
        <div style={{ marginBottom: '0.5rem' }}>
          <Link
            href="/admin/approval"
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '0.5rem', color: '#d1d5db', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '500', transition: 'background-color 0.2s ease' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#374151'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <CheckCircle size={20} style={{ color: '#9ca3af' }} />
            <span>Xét duyệt user</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}