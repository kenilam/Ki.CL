const FORM = `import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

const TAGS = ['css', 'react', 'seo'];

const Search = () => {
  const ref = useRef<HTMLFormElement>(null);
  const { key } = useLocation();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const chosen = params.getAll('tag');

  useEffect(() => {
    ref.current?.reset();
  }, [key]);

  return (
    <search>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          navigate({ search: toSearch(event.currentTarget) });
        }}
        ref={ref}
      >
        <input defaultValue={params.get('q') ?? ''} name='q' type='search' />
        {TAGS.map((tag) => {
          return (
            <label key={tag}>
              <input
                defaultChecked={chosen.includes(tag)}
                name='tag'
                type='checkbox'
                value={tag}
              />
              {tag}
            </label>
          );
        })}
        <button>Search</button>
      </form>
    </search>
  );
};`;

export { FORM };
