with import <nixpkgs> {};

mkShell {
  name = "zhaqenl.github.io";
  buildInputs = [ nodejs_22 ];
}
