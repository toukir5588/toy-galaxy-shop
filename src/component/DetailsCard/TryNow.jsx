import React from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const TryNow = () => {
    const navigate = useNavigate();

    const handleTryNow = (e)=>{
        e.preventDefault();
        toast.success('success');
        // navigate('/')
    }

    return (
        <div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mt-5">
        <div className="card-body">
          <h1 className="text-2xl font-bold text-center">Try Now This Toy</h1>
          <form onSubmit={handleTryNow}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input type="email" name="email" className="input" placeholder="Email" />
              <label className="label">Password</label>
              <input type="password" name="password" className="input" placeholder="Password" />
              <button className="btn btn-c mt-4">Try Now</button>
            </fieldset>
          </form>
        </div>
      </div>
        </div>
    );
};

export default TryNow;